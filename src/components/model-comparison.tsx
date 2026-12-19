"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"

// From the saved evaluation at the linked commit. All runs use the same 6,789 positives and 6,933 negatives.
const source = "https://github.com/MohAsef-Qayumi/Cardiosense/blob/17a86daca65a9b4616fba2b69b4063f9edb5cb82/public/model-metrics.json"
const runs = [
  { name: "Soft voting", tp: 5130, fp: 1992, auc: 0.8041846759305558 },
  { name: "Stacking", tp: 5128, fp: 1994, auc: 0.8041482606375518 },
  { name: "Random forest", tp: 5112, fp: 1983, auc: 0.8029682691711382 },
  { name: "LightGBM", tp: 5107, fp: 1986, auc: 0.803726000457592 },
  { name: "XGBoost", tp: 5070, fp: 1969, auc: 0.802498269689323 },
]

export function ModelComparison() {
  const [index, setIndex] = useState(0)
  const { tp, fp, auc } = runs[index]
  const metrics = [
    ["Recall", (100 * tp / 6789).toFixed(2) + "%"],
    ["Precision", (100 * tp / (tp + fp)).toFixed(2) + "%"],
    ["ROC AUC", auc.toFixed(4)],
    ["False negatives", (6789 - tp).toLocaleString("en-US")],
    ["False positives", fp.toLocaleString("en-US")],
    ["Accuracy", (100 * (tp + 6933 - fp) / 13722).toFixed(2) + "%"],
  ]
  return (
    <div className="my-6 rounded-xl border border-line bg-bg p-4">
      <label className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
        Compare model results
        <select value={index} onChange={e => setIndex(Number(e.target.value))} className="rounded-lg border border-line bg-surface px-2 py-2">
          {runs.map(({ name }, i) => <option key={name} value={i}>{name}</option>)}
        </select>
      </label>
      <dl className="my-5 grid grid-cols-2 gap-4 sm:grid-cols-3" aria-live="polite" aria-atomic="true">
        {metrics.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="font-mono text-xl tracking-tight">{value}</dd>
          </div>
        ))}
      </dl>
      <a className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-accent" href={source}
        target="_blank" rel="noopener noreferrer">View evaluation data <ArrowUpRight size={13} /></a>
    </div>
  )
}
