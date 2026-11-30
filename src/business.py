import numpy as np

DEFAULT_POLICY = {
    "optimal_cutoff": 0.190,
    "approve_cutoff": 0.143,
    "decline_cutoff": 0.238,
    "profit_repaid": 1.0,
    "loss_default": -4.0,
}

def classify_risk_tier(pd_score: float, policy: dict = DEFAULT_POLICY) -> dict:
    approve_cut = policy["approve_cutoff"]
    decline_cut = policy["decline_cutoff"]
    if pd_score < approve_cut:
        tier = "AUTO_APPROVE"
        action = "Approve loan automatically at standard pricing"
    elif pd_score < decline_cut:
        tier = "MANUAL_REVIEW"
        action = "Route to credit analyst for income/bureau verification"
    else:
        tier = "AUTO_DECLINE"
        action = "Decline application due to elevated default risk"
    return {
        "pd": round(float(pd_score), 4),
        "risk_tier": tier,
        "recommended_action": action,
        "thresholds": {
            "auto_approve_below": approve_cut,
            "manual_review_below": decline_cut,
            "auto_decline_at_or_above": decline_cut,
        },
    }

def simulate_portfolio_profit(
    y_true: np.ndarray,
    y_prob: np.ndarray,
    thresholds: np.ndarray | None = None,
    profit_repaid: float = 1.0,
    loss_default: float = -4.0,
) -> dict:
    if thresholds is None:
        thresholds = np.linspace(0.05, 0.50, 91)
    best_t, best_profit = 0.190, -np.inf
    for t in thresholds:
        approved = y_prob < t
        repaid = np.sum(approved & (y_true == 0))
        defaulted = np.sum(approved & (y_true == 1))
        profit = repaid * profit_repaid + defaulted * loss_default
        if profit > best_profit:
            best_profit = profit
            best_t = float(t)
    approved_mask = y_prob < best_t
    return {
        "optimal_cutoff": round(best_t, 3),
        "approval_rate": round(float(np.mean(approved_mask)), 4),
        "approved_default_rate": round(float(np.mean(y_true[approved_mask])), 4),
        "portfolio_default_rate": round(float(np.mean(y_true)), 4),
        "net_profit_units": round(float(best_profit), 1),
    }
