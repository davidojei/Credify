import os
import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from api.schemas import ScoreRequest, ScoreResponse
from src.business import classify_risk_tier
from src.explain import extract_reason_codes
from src.features import add_application_features

app = FastAPI(title="Credify Credit Risk API", version="1.0.0")

BUNDLE_PATH = os.getenv(
    "CREDIFY_BUNDLE_PATH",
    "/content/Credify_Data/credify_production_bundle.joblib",
)
TEST_DATA_PATH = os.getenv(
    "CREDIFY_TEST_PATH",
    "/content/Credify_Data/test_v4.parquet",
)

_bundle = None
_test_df = None

def get_bundle():
    global _bundle
    if _bundle is None and os.path.exists(BUNDLE_PATH):
        _bundle = joblib.load(BUNDLE_PATH)
    return _bundle

def get_test_df():
    global _test_df
    if _test_df is None and os.path.exists(TEST_DATA_PATH):
        _test_df = pd.read_parquet(TEST_DATA_PATH)
    return _test_df

def _encode_for_models(df_feat: pd.DataFrame, bundle: dict) -> tuple[pd.DataFrame, pd.DataFrame]:
    feature_cols = bundle["feature_cols"]
    cat_categories = bundle.get("cat_categories", {})
    raw_aligned = df_feat.reindex(columns=feature_cols).copy()
    enc = raw_aligned.copy()
    for col, cats in cat_categories.items():
        if col in enc.columns:
            enc[col] = pd.Categorical(
                enc[col].astype(str).fillna("MISSING"), categories=cats
            ).codes
    return enc, raw_aligned

@app.get("/health")
def health():
    bundle = get_bundle()
    if bundle is None:
        return {
            "status": "ok",
            "bundle_loaded": False,
            "default_thresholds": {"approve_cutoff": 0.143, "decline_cutoff": 0.238},
        }
    return {
        "status": "ok",
        "bundle_loaded": True,
        "ensemble": f"{bundle['blend_weight_lgb']:.2f} LGB + {bundle['blend_weight_xgb']:.2f} XGB",
        "oof_roc_auc": bundle["metrics"]["oof_roc_auc"],
        "thresholds": bundle["thresholds"],
    }

@app.post("/score", response_model=ScoreResponse)
def score_applicant(req: ScoreRequest):
    bundle = get_bundle()
    if bundle is None:
        raise HTTPException(
            status_code=503,
            detail=f"Model bundle not found at {BUNDLE_PATH}. Place credify_production_bundle.joblib there first.",
        )

    test_df = get_test_df()
    if req.sk_id_curr is not None and test_df is not None:
        matched = test_df[test_df["SK_ID_CURR"] == req.sk_id_curr]
        if matched.empty:
            raise HTTPException(status_code=404, detail=f"SK_ID_CURR {req.sk_id_curr} not found")
        row_df = matched.iloc[[0]].copy()
    elif test_df is not None and not test_df.empty:
        row_df = test_df.iloc[[0]].copy()
    else:
        raise HTTPException(status_code=400, detail="test_v4.parquet not found; provide feature table")

    for k, v in req.overrides.items():
        if k in row_df.columns:
            row_df[k] = v

    row_df = add_application_features(row_df)
    enc_df, raw_df = _encode_for_models(row_df, bundle)

    lgb_prob = float(np.mean([m.predict_proba(enc_df)[:, 1][0] for m in bundle["lgb_models"]]))
    xgb_prob = float(np.mean([m.predict_proba(enc_df)[:, 1][0] for m in bundle["xgb_models"]]))
    pd_score = bundle["blend_weight_lgb"] * lgb_prob + bundle["blend_weight_xgb"] * xgb_prob

    policy = {
        **bundle["thresholds"],
        "profit_repaid": 1.0,
        "loss_default": -4.0,
    }
    decision = classify_risk_tier(pd_score, policy=policy)
    reasons = extract_reason_codes(
        bundle["xgb_models"][0].get_booster(),
        enc_df,
        raw_df.iloc[0],
        top_k=3,
    )

    return ScoreResponse(
        sk_id_curr=req.sk_id_curr,
        default_probability=decision["pd"],
        risk_tier=decision["risk_tier"],
        recommended_action=decision["recommended_action"],
        model_version="v4-ensemble-lgb-xgb",
        oof_roc_auc=bundle["metrics"]["oof_roc_auc"],
        risk_drivers=reasons["risk_drivers"],
        protective_factors=reasons["protective_factors"],
    )
