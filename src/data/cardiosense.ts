// From the saved evaluation at the linked commit. All runs use the same 6,789 positives and 6,933 negatives.
export const positives = 6789
export const source = "https://github.com/MohAsef-Qayumi/Cardiosense/blob/17a86daca65a9b4616fba2b69b4063f9edb5cb82/public/model-metrics.json"
export const runs = [
  { name: "Soft voting", tp: 5130, fp: 1992, auc: 0.8041846759305558 },
  { name: "Stacking", tp: 5128, fp: 1994, auc: 0.8041482606375518 },
  { name: "Random forest", tp: 5112, fp: 1983, auc: 0.8029682691711382 },
  { name: "LightGBM", tp: 5107, fp: 1986, auc: 0.803726000457592 },
  { name: "XGBoost", tp: 5070, fp: 1969, auc: 0.802498269689323 },
]
