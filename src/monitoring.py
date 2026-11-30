import numpy as np

def population_stability_index(expected: np.ndarray, actual: np.ndarray, buckets: int = 10) -> float:
    quantiles = np.linspace(0, 100, buckets + 1)
    edges = np.percentile(expected, quantiles)
    edges[0], edges[-1] = -np.inf, np.inf
    exp_counts = np.histogram(expected, bins=edges)[0] / max(len(expected), 1)
    act_counts = np.histogram(actual, bins=edges)[0] / max(len(actual), 1)
    eps = 1e-6
    exp_p = np.clip(exp_counts, eps, None)
    act_p = np.clip(act_counts, eps, None)
    return round(float(np.sum((act_p - exp_p) * np.log(act_p / exp_p))), 5)
