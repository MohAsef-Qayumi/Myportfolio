import { ArrowUpRight } from "lucide-react"
import { Section } from "@/components/section"
import { experience, profile } from "@/data/profile"

export function Experience() {
  return (
    <Section id="experience" title="Experience" actions={
      <a href={profile.resume} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-sm font-medium hover:text-accent">
        View résumé <ArrowUpRight size={16} />
      </a>
    }>
      <ol className="divide-y divide-line">
        {experience.map(job => (
          <li key={job.period} className="grid items-baseline gap-2 py-6 last:pb-0 md:grid-cols-[1fr_1.35fr_1.85fr] md:gap-5">
            <p className="font-mono text-xs text-muted">{job.period}</p>
            <div>
              <h3 className="text-xl font-medium tracking-[-.04em]">{job.role}</h3>
              <p className="mt-1 text-sm text-muted">{job.company} · {job.location}</p>
            </div>
            <div>
              <p className="leading-relaxed text-muted">{job.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
                {job.stack.map(t => <li key={t} className="tag">{t}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
