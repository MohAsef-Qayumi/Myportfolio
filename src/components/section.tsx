type SectionProps = {
  id: string
  title: string
  actions?: React.ReactNode
  children: React.ReactNode
}

export function Section({ id, title, children, actions }: SectionProps) {
  return (
    <section id={id} className="page-section container" aria-labelledby={`${id}-title`}>
      <div className="section-head">
        <h2 id={`${id}-title`}>{title}<span>.</span></h2>
        {actions}
      </div>
      {children}
    </section>
  )
}
