"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Github, X } from "lucide-react"
import { Section } from "@/components/section"
import { ModelComparison } from "@/components/model-comparison"
import { categories, projects, profile, type Project, type Category } from "@/data/profile"

export function Projects() {
  const [filter, setFilter] = useState<Category>("All")
  const [selected, setSelected] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const visible = projects.filter(project => filter === "All" || project.categories.includes(filter))
  const additional = visible.filter(project => !project.featured)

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
      <div>
        {visible.filter(project => project.featured).map(project => (
          <article key={project.title} className="project">
            <div className="md:col-span-5">
              <h3 className="display text-[28px]">{project.title}</h3>
              <p className="mt-1 text-[15px] font-medium text-accent">{project.kind}</p>
              <p className="mt-4 text-[17px] leading-relaxed">{project.summary}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.stack.join(", ")}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] font-semibold">
                <button type="button" className="btn-primary" aria-haspopup="dialog"
                  aria-label={`Read case study: ${project.title}`} onClick={() => setSelected(project)}>
                  Read case study
                </button>
                <ProjectLinks project={project} />
              </div>
            </div>
            <Preview project={project} mobileFirst={filter === "Mobile"} />
          </article>
        ))}
      </div>
      {additional.length > 0 && (
        <div className="mt-6">
          <h3 className="display mb-4 text-2xl">More projects</h3>
          <ul className="divide-y divide-line border-y border-line">
            {additional.map(project => (
              <li key={project.title}>
                <button type="button" className="project-line" onClick={() => setSelected(project)} aria-haspopup="dialog">
                  <span className="text-lg font-semibold">{project.title}</span>
                  <span className="col-start-1 text-[15px] leading-relaxed text-muted md:col-start-auto">{project.summary}</span>
                  <span className="hidden text-[15px] font-semibold text-accent md:inline">Details</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="mt-8 text-[15px] font-semibold">
        <a href={`${profile.socials.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="link">
          See all repositories on GitHub
        </a>
      </p>
      <dialog ref={dialog} aria-labelledby="project-heading" className="detail"
        onClose={() => setSelected(null)}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}>
        <div className="relative p-6 sm:p-9">
          <button type="button" aria-label="Close project" className="icon-button absolute right-4 top-4 border border-line"
            onClick={() => dialog.current?.close()}><X size={18} /></button>
          {selected && <ProjectDetail project={selected} mobileFirst={filter === "Mobile"} />}
        </div>
      </dialog>
    </Section>
  )
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="link">Live site<span className="sr-only">: {project.title}</span></a>}
      {project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link">Source code<span className="sr-only">: {project.title}</span></a>}
    </>
  )
}

function Preview({ project, mobileFirst }: { project: Project; mobileFirst: boolean }) {
  const { web, mobile } = project.images ?? {}
  if (mobileFirst && mobile) {
    return (
      <div className="shot flex justify-center gap-[6%] px-6 pt-10 md:col-span-7">
        {mobile.map(path => (
          <Image key={path} src={path} alt={`${project.title} mobile app`} width={720} height={1460} sizes="220px"
            className="handset -mb-[18%] w-[34%]" />
        ))}
      </div>
    )
  }
  return web && (
    <div className="shot md:col-span-7">
      <Image src={web} alt={`${project.title} screenshot`} width={1600} height={1000}
        sizes="(min-width: 1240px) 680px, (min-width: 768px) 56vw, 92vw" className="w-full" />
      {mobile?.[0] && (
        <Image src={mobile[0]} alt={`${project.title} mobile app`} width={720} height={1460} sizes="160px"
          className="handset absolute -bottom-[14%] right-[3%] w-[23%]" />
      )}
    </div>
  )
}

function ProjectDetail({ project, mobileFirst }: { project: Project; mobileFirst: boolean }) {
  const [mobile, setMobile] = useState(mobileFirst)
  return (
    <>
      <h3 className="display mr-12 text-3xl" id="project-heading">{project.title}</h3>
      <p className="mt-1 text-[15px] font-medium text-accent">{project.kind}, {project.year}</p>
      <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary">Live site <ArrowUpRight size={16} /></a>}
        {project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost"><Github size={16} /> Source code</a>}
      </div>
      {project.title === "CardioSense" && <ModelComparison />}
      {project.images?.web && (
        <div className="mt-6">
          {project.images.mobile?.length && (
            <div className="filters mb-4" role="group" aria-label="Screenshot view">
              <button type="button" aria-pressed={!mobile} onClick={() => setMobile(false)}>Website</button>
              <button type="button" aria-pressed={mobile} onClick={() => setMobile(true)}>Mobile app</button>
            </div>
          )}
          {mobile && project.images.mobile ? (
            <div className="flex justify-center gap-3 rounded-xl border border-line bg-surface px-3 py-4 sm:gap-6">
              {project.images.mobile.map((path, i) => (
                <Image key={path} src={path} alt={`${project.title} mobile ${i === 0 ? "home" : "profile"}`}
                  width={720} height={1460} sizes="(min-width: 520px) 200px, 38vw"
                  className="w-[46%] max-w-[200px] rounded-xl border border-line" />
              ))}
            </div>
          ) : (
            <Image src={project.images.web} alt={`${project.title} website`} width={1440} height={900}
              sizes="(min-width: 680px) 600px, 85vw" className="w-full rounded-xl border border-line" />
          )}
        </div>
      )}
      <h4 className="mt-6 font-semibold ">The problem</h4>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.problem}</p>
      <h4 className="mt-5 font-semibold tracking-tight">How it works</h4>
      <ul className="ml-4 mt-2 list-disc space-y-2 text-[15px] leading-relaxed text-muted marker:text-accent">
        {project.highlights.map(point => <li key={point}>{point}</li>)}
      </ul>
      <h4 className="mt-5 font-semibold">Built with</h4>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{project.stack.join(", ")}</p>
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
