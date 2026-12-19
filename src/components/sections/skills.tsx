import { skills } from "@/data/profile"

export function Skills() {
  return (
    <div id="skills" className="mt-14">
      <h3 className="mb-6 text-2xl font-medium tracking-[-.04em]">Technical skills</h3>
      <dl className="grid gap-x-9 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ group, items }) => (
          <div key={group} className="border-t border-line pt-5">
            <dt className="font-medium tracking-tight">{group}</dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-muted">{items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
