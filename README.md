# Credify â€” Credit Risk Scoring & Explainable Underwriting Engine

End-to-end credit default risk pipeline built on Home Credit multi-table relational & behavioral data (`307,511` train / `48,744` test applicants across 7 relational tables).

## Key Results
- **Baseline 5-Fold OOF ROC-AUC:** `0.75498`
- **Champion Ensemble (`0.43 LightGBM + 0.57 XGBoost`) 5-Fold OOF ROC-AUC:** **`0.79091`** (`PR-AUC: 0.28563`)
- **Underwriting Cutoff (`0.190`):** Reduces approved default rate from `8.07%` to `5.52%` while approving `89.8%` of applicants.

## Repository Layout
- `src/features.py` â€” Domain ratios, external bureau aggregations, recency & drift features
- `src/business.py` â€” 3-tier underwriting policy (`AUTO_APPROVE`, `MANUAL_REVIEW`, `AUTO_DECLINE`) & profit simulation
- `src/explain.py` â€” SHAP reason code extraction (`+PD` risk drivers and `-PD` protective factors)
- `src/evaluate.py` & `src/monitoring.py` â€” ROC-AUC, PR-AUC, Brier score, and Population Stability Index (PSI)
- `api/main.py` & `api/schemas.py` â€” FastAPI `/health` and `/score` endpoints
- `MODEL_CARD.md` â€” Model documentation, metrics, and underwriting policy summary
