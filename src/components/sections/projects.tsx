import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Section } from "@/components/section"
import { projects, profile, type Project, type ProjectApp } from "@/data/profile"

export function Projects() {
  return (
    <Section id="projects" index="03" title="Selected work">
      <ol className="divide-y divide-line border-y border-line">
        {projects.map((project, i) => (
          <ProjectRow key={project.title} project={project} index={i + 1} />
        ))}
      </ol>

      <p className="mt-8 text-sm text-muted">
        More on{" "}
        <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="link">
          GitHub
        </a>
        .
      </p>
    </Section>
  )
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const links = [
    project.live && { label: "Live", href: project.live },
    project.repo && { label: "Source", href: project.repo },
  ].filter(Boolean) as { label: string; href: string }[]

  return (
    <li className="grid gap-6 py-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
      <div>
        <div className="flex items-baseline gap-3 font-mono text-xs text-muted">
          <span>{String(index).padStart(2, "0")}</span>
          <span>{project.year}</span>
          {project.label && <span className="rounded bg-accent/10 px-1.5 py-0.5 text-accent">{project.label}</span>}
          {project.status === "in-progress" && (
            <span className="rounded bg-accent/10 px-1.5 py-0.5 text-accent">In progress</span>
          )}
        </div>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-2 text-muted">{project.summary}</p>

        {links.length > 0 && (
          <div className="mt-5 flex gap-5 text-sm">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 font-medium hover:text-accent"
              >
                {l.label}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        )}

        {project.images && (
          <div className="mt-6 flex items-end gap-3">
            {project.images.web && (
              <Image
                src={project.images.web}
                alt={`${project.title} on desktop`}
                width={1440}
                height={900}
                sizes="(min-width: 1024px) 360px, 70vw"
                className="min-w-0 flex-1 rounded-md border border-line"
              />
            )}
            {project.images.mobile?.map((src) => (
              <Image
                key={src}
                src={src}
                alt={`${project.title} mobile app`}
                width={720}
                height={1460}
                sizes="96px"
                className="w-16 shrink-0 rounded-md border border-line sm:w-20"
              />
            ))}
          </div>
        )}
      </div>

      <div className="space-y-5">
        <p className="text-sm leading-relaxed">
          <span className="eyebrow mr-2">Problem</span>
          <span className="text-muted">{project.problem}</span>
        </p>
        <ul className="space-y-2 text-sm text-muted">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-accent" />
              {h}
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
      </div>

      {project.apps && <AppGallery title={project.title} apps={project.apps} />}
    </li>
  )
}

function AppGallery({ title, apps }: { title: string; apps: ProjectApp[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2" aria-label={`Apps in ${title}`}>
      {apps.map((app) => (
        <li key={app.name}>
          <a
            href={app.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-md border border-line bg-surface transition-colors hover:border-accent"
          >
            <div className="overflow-hidden border-b border-line">
              <Image
                src={app.image}
                alt={`${app.name} window`}
                width={1440}
                height={810}
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 90vw"
                className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
              />
            </div>
            <div className="flex items-start justify-between gap-3 px-4 py-3">
              <div>
                <h4 className="text-sm font-medium">{app.name}</h4>
                <p className="mt-0.5 text-sm text-muted">{app.summary}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium group-hover:text-accent">
                Source
                <ArrowUpRight
                  aria-hidden
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  )
}
