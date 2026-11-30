import numpy as np
import pandas as pd
import xgboost as xgb

def extract_reason_codes(
    booster: xgb.Booster,
    row_encoded: pd.DataFrame,
    row_raw: pd.Series,
    top_k: int = 3,
) -> dict:
    dmat = xgb.DMatrix(row_encoded)
    contribs = booster.predict(dmat, pred_contribs=True)[0, :-1]
    s = pd.Series(contribs, index=row_encoded.columns)
    risk_drivers = [
        {
            "feature": feat,
            "value": None if pd.isna(row_raw.get(feat)) else _py_scalar(row_raw.get(feat)),
            "shap_impact": round(float(val), 4),
            "direction": "increases_default_risk",
        }
        for feat, val in s.sort_values(ascending=False).head(top_k).items()
    ]
    protective_factors = [
        {
            "feature": feat,
            "value": None if pd.isna(row_raw.get(feat)) else _py_scalar(row_raw.get(feat)),
            "shap_impact": round(float(val), 4),
            "direction": "reduces_default_risk",
        }
        for feat, val in s.sort_values(ascending=True).head(top_k).items()
    ]
    return {
        "risk_drivers": risk_drivers,
        "protective_factors": protective_factors,
    }

def _py_scalar(v):
    if hasattr(v, "item"):
        return v.item()
    return v
