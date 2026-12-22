import { about } from "@/data/profile"

export function Services() {
  return (
    <section aria-label="What I build" className="border-b border-line bg-surface">
      <div className="container grid gap-10 py-14 md:grid-cols-3 md:gap-12 md:py-16">
        {about.work.map(({ label, detail, tools }) => (
          <div key={label}>
            <h2 className="display text-[22px]">{label}</h2>
            <p className="mt-3 leading-relaxed text-muted">{detail}</p>
            <p className="mt-4 text-[15px] font-medium leading-relaxed">{tools}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
