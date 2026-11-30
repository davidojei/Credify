# Credify: Explainable Credit Risk Scoring and Underwriting

Ever wondered how a lender looks past a single credit score and decides whether a borrower is safe to fund right away, needs a human second look, or carries too much risk? Credify is the system I built to answer that question from start to finish on real multi-table lending data.

Live dashboard: [credify-gules.vercel.app](https://credify-gules.vercel.app/)
Model card: [MODEL_CARD.md](MODEL_CARD.md)

## The Problem and Dataset

Most basic credit models look at a single borrower table and stop there. Real lending risk lives across history: how past loans were repaid, whether payments arrived late or short, how much credit is currently being used, and how recent behavior compares to older habits.

I built Credify on the Home Credit lending dataset, covering 307,511 training applicants and 48,744 test applicants connected across 7 relational tables:

* `application_train.csv` and `application_test.csv`: core applicant profile, income, loan annuity, requested credit, and external risk sources (`EXT_SOURCE_1`, `EXT_SOURCE_2`, `EXT_SOURCE_3`), with an 8.07% base default rate in training
* `bureau.csv` and `bureau_balance.csv`: external credit bureau records and monthly status histories across prior loans
* `previous_application.csv`: past loan applications with Home Credit, including approval and refusal history
* `installments_payments.csv`: installment due dates, actual payment dates, scheduled amounts, and paid amounts
* `POS_CASH_balance.csv`: point-of-sale and cash loan monthly balances and days past due (`SK_DPD`, `SK_DPD_DEF`)
* `credit_card_balance.csv`: monthly credit card balances, limits, drawing counts, and utilization

![Credify live underwriting dashboard](docs/dashboard-overview.png)

## How the Modeling Process Climbed

Rather than throwing every table together at once and hoping for the best, I treated feature engineering like a series of controlled experiments. Every step used the exact same 5-fold stratified cross validation (`random_state=42`) so any score change had to earn its keep on out-of-fold validation ROC-AUC.

1. Baseline cleanup and pruning: started with `application_train.csv`, removed 32 numeric columns with correlation above 0.95 (such as `AMT_GOODS_PRICE` alongside `AMT_CREDIT`), replaced the `365243` sentinel anomaly in `DAYS_EMPLOYED` with `NaN`, cast categoricals cleanly, and dropped 14 zero-importance columns. That brought the table to 76 columns with a 5-fold OOF ROC-AUC of `0.75498` (and `0.75500` after pruning).
2. Core borrower ratios: added `CREDIT_TO_INCOME`, `ANNUITY_TO_INCOME`, `EMPLOYED_TO_AGE_RATIO`, and `EXT_SOURCE_MEAN`, moving to 80 columns and `0.75511` ROC-AUC.
3. External bureau history: aggregated active loan counts, active ratios, credit and debt sums, overdue days and amounts, credit prolongations, and debt-to-credit utilization per `SK_ID_CURR`, reaching 91 columns and `0.75966` ROC-AUC.
4. Previous applications: summarized prior approval and refusal counts and ratios, average and max past credit, application-to-credit ratios, decision timing, and payment counts, reaching 102 columns and `0.76582` ROC-AUC.
5. Installment repayment behavior: computed `DAYS_LATE`, late payment flags, `AMT_DIFF`, underpayment flags (shortfalls over `1.0`), and `PAYMENT_RATIO` across installment records, reaching 112 columns and `0.77275` ROC-AUC.
6. Cross-table interactions: added `EXT_SOURCE_PROD`, `EXT_SOURCE_STD`, `EXT_SOURCE_MIN`, `EXT_SOURCE_MAX`, `PAYMENT_RATE`, `INCOME_PER_PERSON`, `TOTAL_DEBT_TO_INCOME`, `LOAN_STEP_UP_RATIO`, `AVG_PAST_INSTALLMENT`, and `ANNUITY_VS_PAST_INST_RATIO`, reaching 122 columns and `0.77734` ROC-AUC.
7. POS cash and credit card balances: aggregated POS contract months, DPD counts and ratios, future installment counts, credit card balances, limits, utilization (`CC_UTILIZATION`), ATM draw share (`CC_ATM_DRAW_RATIO`), and drawing counts, reaching 138 columns and `0.78144` ROC-AUC.
8. Recency, drift, and tuning: mapped `bureau_balance` delinquency statuses (`0` through `5`), separated active-only external debt utilization, and added recency and trend drift features across 149 columns, reaching `0.78890` ROC-AUC.
9. Dual-model ensemble: blended LightGBM and XGBoost (`0.43` LightGBM + `0.57` XGBoost) on the 5-fold out-of-fold predictions, reaching `0.79091` ROC-AUC and `0.28563` PR-AUC.

![Model validation climb across feature iterations](docs/model-accuracy-climb.png)

## Turning Probabilities Into Lending Decisions

A probability of default on its own does not tell a lending team what to do on Monday morning. In `src/business.py`, scores connect to a three-tier routing policy and cutoff analysis:

* Instant approval (`PD < 14.3%`): covers 76.4% of scored applications where risk is low enough for automated straight-through processing
* Human review (`14.3%` to `23.8%` PD): covers 13.4% of borderline applications that benefit from an analyst checking income stability, recent repayment trends, and SHAP explanations
* Auto-declined (`PD > 23.8%`): covers 10.2% of higher-risk applications routed out automatically with clear reason codes

At a `0.190` portfolio cutoff with a 4x default loss weight, the policy approves 89.8% of applicants while cutting the approved default rate from 8.07% down to 5.52% (a +24.6% net portfolio gain in the business simulation). And through `src/explain.py`, each decision surfaces plain-language reason codes showing which factors push risk up (`+PD`) or pull risk down (`-PD`).

![Sample borrower score and SHAP reason codes](docs/shap-reason-codes.png)

## Project Structure

* `src/features.py`: feature engineering across the applicant and related credit tables
* `src/cv.py`: cross-validation utilities for consistent fold evaluation
* `src/train.py`: model training and ensemble blending logic
* `src/evaluate.py`: ROC-AUC, PR-AUC, calibration, and threshold evaluation
* `src/explain.py`: SHAP reason code generation for individual predictions
* `src/business.py`: three-tier underwriting policy, guardrails, and portfolio cutoff simulation
* `src/monitoring.py`: drift and stability checks such as Population Stability Index (PSI)
* `api/main.py` and `api/schemas.py`: FastAPI service exposing `/health` and `/score` endpoints
* `web/`: Next.js frontend and `/api/score` route for interactive borrower testing and evaluation views
* `MODEL_CARD.md`: summary of intended use, data scope, metrics, and underwriting policy
* `docker-compose.yml`: container setup for running the API and web app locally

## Running It Locally

Run the web dashboard from the `web` folder:

```bash
cd web
npm install
npm run dev
```

Run the API from the project root:

```bash
pip install -r requirements.txt
uvicorn api.main:app --reload
```

Or run both with Docker:

```bash
docker compose up --build
```