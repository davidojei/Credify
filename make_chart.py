import matplotlib.pyplot as plt
steps = ["Baseline","Ratios","Bureau","Prev apps","Installments","Interactions","POS+CC","Recency","Ensemble"]
auc = [0.75500,0.75511,0.75966,0.76582,0.77275,0.77734,0.78144,0.78890,0.79091]
plt.figure(figsize=(9,4))
plt.plot(steps, auc, marker="o")
plt.xticks(rotation=30, ha="right")
plt.ylabel("5-fold OOF ROC-AUC")
plt.title("Model validation climb")
plt.tight_layout()
plt.savefig("docs/model-accuracy-climb.png", dpi=150)
