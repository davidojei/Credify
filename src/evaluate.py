import numpy as np
from sklearn.metrics import average_precision_score, brier_score_loss, roc_auc_score

def evaluate_predictions(y_true: np.ndarray, y_prob: np.ndarray) -> dict:
    return {
        "roc_auc": round(float(roc_auc_score(y_true, y_prob)), 5),
        "pr_auc": round(float(average_precision_score(y_true, y_prob)), 5),
        "brier_score": round(float(brier_score_loss(y_true, y_prob)), 5),
    }
