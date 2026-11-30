# Credify Credit Risk Model Card

## Model Overview
- **Task:** Binary classification of loan default risk (`TARGET = 1` vs `0`) on Home Credit risk & behavioral tables (`307,511` training applicants, `48,744` test applicants).
- **Architecture:** 5-fold stratified ensemble blending **Tuned Regularized LightGBM** (`0.43` weight, `0.78928` OOF ROC-AUC) and **5-Fold Histogram XGBoost** (`0.57` weight, `0.79005` OOF ROC-AUC) across **153 engineered features** spanning all 7 relational tables plus 12-month/6-month behavioral drift indicators.

## Validation & Underwriting Performance (5-Fold Out-of-Fold)
- **5-Fold OOF ROC-AUC:** `0.79091` (`+0.03593` over `0.75498` raw application baseline)
- **5-Fold OOF PR-AUC:** `0.28563`
- **Underwriting Policy (`profit = +1.0` repaid, `loss = -4.0` default):**
  - **Auto-Approve:** `PD < 0.143`
  - **Manual Review:** `0.143 <= PD < 0.238`
  - **Auto-Decline:** `PD >= 0.238`
  - **Optimal Single Cutoff:** `0.190` (`89.8%` approval rate, `5.52%` default rate among approved vs `8.07%` portfolio average)

## Explainability & Governance
- Every prediction exposes top SHAP risk drivers (`+PD`) and protective factors (`-PD`) for auditability and analyst review.
- Designed as a decision-support tool for underwriting triageâ€”not a standalone credit determination without policy compliance checks.
