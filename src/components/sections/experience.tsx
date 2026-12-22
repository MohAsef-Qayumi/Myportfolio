import { Section } from "@/components/section"
import { experience, profile } from "@/data/profile"

export function Experience() {
  return (
    <Section id="experience" title="Experience" className="bg-surface" actions={
      <a href={profile.resume} target="_blank" rel="noopener" className="link text-[15px] font-semibold">Open CV</a>
    }>
      <ol className="divide-y divide-line">
        {experience.map(job => (
          <li key={job.period} className="grid gap-x-10 gap-y-3 py-7 first:pt-0 last:pb-0 md:grid-cols-12">
            <div className="md:col-span-5">
              <h3 className="text-xl font-semibold">{job.role}</h3>
              <p className="mt-1">{job.company}, {job.location}</p>
              <p className="mt-1 text-[15px] tabular-nums text-muted">{job.period}</p>
            </div>
            <div className="md:col-span-7">
              <p className="leading-relaxed">{job.summary}</p>
              <p className="mt-2 text-[15px] text-muted">{job.stack.join(", ")}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
