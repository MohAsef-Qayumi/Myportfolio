"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, ArrowRight, Github, X } from "lucide-react"
import { Section } from "@/components/section"
import { ModelComparison } from "@/components/model-comparison"
import { ProjectArt } from "@/components/project-art"
import { categories, projects, profile, type Project, type Category } from "@/data/profile"

export function Projects() {
  const [filter, setFilter] = useState<Category>("All")
  const [selected, setSelected] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const visible = projects.filter(project => filter === "All" || project.categories.includes(filter))
  const additional = visible.filter(project => !project.cover)

  useEffect(() => {
    if (!selected) return
    dialog.current?.showModal()
    dialog.current?.scrollTo(0, 0)
  }, [selected])

  return (
    <Section id="projects" title="Selected projects" actions={
      <div className="filters" role="group" aria-label="Filter projects">
        {categories.map(name => (
          <button type="button" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
        ))}
      </div>
    }>
      <span className="sr-only" role="status">{visible.length} projects shown</span>
      <div className="grid gap-x-7 gap-y-11 md:grid-cols-2">
        {visible.filter(project => project.cover).map(project => (
          <article key={project.title} className="project-card">
            <ProjectArt project={project} />
            <div className="mt-5 flex items-center justify-between gap-3">
              <h3>
                <button type="button" onClick={() => setSelected(project)} aria-haspopup="dialog">
                  {project.title}<span className="sr-only"> project details</span>
                </button>
              </h3>
              <ArrowUpRight size={22} strokeWidth={1.8} aria-hidden />
            </div>
            <p className="mt-1.5 max-w-[34rem] text-[16px] leading-relaxed text-muted">{project.summary}</p>
            <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 4).map(tool => <li className="tag" key={tool}>{tool}</li>)}
            </ul>
          </article>
        ))}
      </div>
      {additional.length > 0 && (
        <div className="mt-14">
          <h3 className="mb-4 text-2xl font-medium tracking-[-.04em]">More projects</h3>
          <ul className="divide-y divide-line border-y border-line">
            {additional.map(project => (
              <li key={project.title}>
                <button type="button" className="project-line" onClick={() => setSelected(project)} aria-haspopup="dialog">
                  <span className="text-lg font-medium tracking-tight">{project.title}</span>
                  <span className="text-sm text-muted">{project.kind}</span>
                  <span className="hidden font-mono text-xs text-muted md:inline">{project.stack.slice(0, 3).join(" · ")}</span>
                  <ArrowUpRight size={19} aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <a href={`${profile.socials.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-medium hover:text-accent">
        <Github size={16} /> See all repositories <ArrowRight size={16} />
      </a>
      <dialog ref={dialog} aria-labelledby="project-heading" className="detail"
        onClose={() => setSelected(null)}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}>
        <div className="relative p-6 sm:p-9">
          <button type="button" aria-label="Close project" className="icon-button absolute right-4 top-4 border border-line"
            onClick={() => dialog.current?.close()}><X size={18} /></button>
          {selected && <ProjectDetail project={selected} />}
        </div>
      </dialog>
    </Section>
  )
}

function ProjectDetail({ project }: { project: Project }) {
  return (
    <>
      <p className="eyebrow mr-12">{project.kind} · {project.year}</p>
      <h3 className="mt-3 text-3xl font-semibold tracking-tight" id="project-heading">{project.title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary">Live site <ArrowUpRight size={16} /></a>}
        {project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Github size={16} /> Source code</a>}
      </div>
      {project.cover === "models" && <ModelComparison />}
      {project.images?.web && (
        <div className="mt-6 flex items-start gap-3">
          <Image src={project.images.web} alt={`${project.title} website`} width={1440} height={900} sizes="420px"
            className="min-w-0 flex-1 rounded-lg border border-line" />
          {project.images.mobile?.map((path, i) => (
            <Image key={path} src={path} alt={`${project.title} mobile ${i === 0 ? "home" : "profile"}`}
              width={720} height={1460} sizes="80px" className="w-[14%] rounded-lg border border-line" />
          ))}
        </div>
      )}
      <h4 className="mt-6 font-semibold tracking-tight">The problem</h4>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.problem}</p>
      <h4 className="mt-5 font-semibold tracking-tight">How it works</h4>
      <ul className="ml-4 mt-2 list-disc space-y-2 text-[15px] leading-relaxed text-muted marker:text-accent">
        {project.highlights.map(point => <li key={point}>{point}</li>)}
      </ul>
      <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.stack.map(tool => <li key={tool} className="tag">{tool}</li>)}
      </ul>
      {project.apps && (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {project.apps.map(app => (
            <li key={app.name}>
              <a href={app.repo} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-line hover:border-accent">
                <Image src={app.image} alt={`${app.name} window`} width={1440} height={810} sizes="300px" className="aspect-video w-full object-cover" />
                <div className="p-3">
                  <h4 className="flex items-center justify-between text-sm font-medium">{app.name}<ArrowUpRight size={15} /></h4>
                  <p className="mt-1 text-sm text-muted">{app.summary}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
