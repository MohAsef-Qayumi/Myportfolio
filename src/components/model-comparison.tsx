"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { positives, runs, source } from "@/data/cardiosense"

export function ModelComparison() {
  const [index, setIndex] = useState(0)
  const { tp, fp, auc } = runs[index]
  const metrics = [
    ["Recall", (100 * tp / positives).toFixed(2) + "%"],
    ["Precision", (100 * tp / (tp + fp)).toFixed(2) + "%"],
    ["ROC AUC", auc.toFixed(4)],
    ["False negatives", (positives - tp).toLocaleString("en-US")],
    ["False positives", fp.toLocaleString("en-US")],
    ["Accuracy", (100 * (tp + 6933 - fp) / 13722).toFixed(2) + "%"],
  ]
  return (
    <div className="my-6 rounded-xl border border-line bg-surface p-5">
      <label className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium">
        Compare model results
        <select value={index} onChange={e => setIndex(Number(e.target.value))} className="rounded-lg border border-line bg-bg px-2 py-2">
          {runs.map(({ name }, i) => <option key={name} value={i}>{name}</option>)}
        </select>
      </label>
      <dl className="my-5 grid grid-cols-2 gap-4 sm:grid-cols-3" aria-live="polite" aria-atomic="true">
        {metrics.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="text-xl font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <a className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-accent" href={source}
        target="_blank" rel="noopener noreferrer">View evaluation data <ArrowUpRight size={13} /></a>
    </div>
  )
}
