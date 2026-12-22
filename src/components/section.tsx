type SectionProps = {
  id: string
  title: string
  actions?: React.ReactNode
  className?: string
  children: React.ReactNode
}

export function Section({ id, title, children, actions, className = "" }: SectionProps) {
  return (
    <section id={id} className={`page-section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5 md:mb-14">
          <h2 id={`${id}-title`}>{title}</h2>
          {actions}
        </div>
        {children}
      </div>
    </section>
  )
}
