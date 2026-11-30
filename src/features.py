import numpy as np
import pandas as pd

EXT_COLS = ["EXT_SOURCE_1", "EXT_SOURCE_2", "EXT_SOURCE_3"]

def add_application_features(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()
    if {"AMT_CREDIT", "AMT_INCOME_TOTAL"}.issubset(df.columns):
        df["CREDIT_TO_INCOME"] = df["AMT_CREDIT"] / (df["AMT_INCOME_TOTAL"] + 1)
    if {"AMT_ANNUITY", "AMT_INCOME_TOTAL"}.issubset(df.columns):
        df["ANNUITY_TO_INCOME"] = df["AMT_ANNUITY"] / (df["AMT_INCOME_TOTAL"] + 1)
    if {"DAYS_EMPLOYED", "DAYS_BIRTH"}.issubset(df.columns):
        df["EMPLOYED_TO_AGE_RATIO"] = df["DAYS_EMPLOYED"] / (df["DAYS_BIRTH"] + 1)
    if set(EXT_COLS).issubset(df.columns):
        df["EXT_SOURCE_MEAN"] = df[EXT_COLS].mean(axis=1)
        df["EXT_SOURCE_PROD"] = df["EXT_SOURCE_1"] * df["EXT_SOURCE_2"] * df["EXT_SOURCE_3"]
        df["EXT_SOURCE_STD"] = df[EXT_COLS].std(axis=1)
        df["EXT_SOURCE_MIN"] = df[EXT_COLS].min(axis=1)
        df["EXT_SOURCE_MAX"] = df[EXT_COLS].max(axis=1)
    if {"AMT_ANNUITY", "AMT_CREDIT"}.issubset(df.columns):
        df["PAYMENT_RATE"] = df["AMT_ANNUITY"] / (df["AMT_CREDIT"] + 1)
    if {"AMT_INCOME_TOTAL", "CNT_FAM_MEMBERS"}.issubset(df.columns):
        df["INCOME_PER_PERSON"] = df["AMT_INCOME_TOTAL"] / (df["CNT_FAM_MEMBERS"] + 1)
    if {"AMT_CREDIT", "BUREAU_DEBT_SUM", "AMT_INCOME_TOTAL"}.issubset(df.columns):
        df["TOTAL_DEBT_TO_INCOME"] = (
            df["AMT_CREDIT"] + df["BUREAU_DEBT_SUM"].fillna(0)
        ) / (df["AMT_INCOME_TOTAL"] + 1)
    if {"AMT_CREDIT", "PREV_AMT_CREDIT_MAX"}.issubset(df.columns):
        df["LOAN_STEP_UP_RATIO"] = df["AMT_CREDIT"] / (df["PREV_AMT_CREDIT_MAX"] + 1)
    if {"INST_AMT_PAYMENT_SUM", "INST_COUNT"}.issubset(df.columns):
        df["AVG_PAST_INSTALLMENT"] = df["INST_AMT_PAYMENT_SUM"] / (df["INST_COUNT"] + 1)
    if {"AMT_ANNUITY", "AVG_PAST_INSTALLMENT"}.issubset(df.columns):
        df["ANNUITY_VS_PAST_INST_RATIO"] = df["AMT_ANNUITY"] / (
            df["AVG_PAST_INSTALLMENT"] + 1
        )
    if {"INST_12M_LATE_RATIO", "INST_LATE_RATIO"}.issubset(df.columns):
        df["INST_LATE_RATIO_DRIFT"] = df["INST_12M_LATE_RATIO"] - df["INST_LATE_RATIO"]
    if {"INST_12M_DAYS_LATE_MEAN", "INST_DAYS_LATE_MEAN"}.issubset(df.columns):
        df["INST_DAYS_LATE_DRIFT"] = df["INST_12M_DAYS_LATE_MEAN"] - df["INST_DAYS_LATE_MEAN"]
    if {"CC_6M_UTIL_MEAN", "CC_UTILIZATION_MEAN"}.issubset(df.columns):
        df["CC_UTIL_DRIFT"] = df["CC_6M_UTIL_MEAN"] - df["CC_UTILIZATION_MEAN"]
    return df
