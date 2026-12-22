import type { Metadata } from "next"
import { profile } from "@/data/profile"
import { resume } from "@/data/resume"
import "./resume.css"

export const metadata: Metadata = {
  title: `${profile.name}, CV`,
  alternates: { canonical: "/resume" },
}

const bare = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")

export default function Resume() {
  const links = [
    { label: "Portfolio", href: "https://www.mohammadasef.tech" },
    { label: "GitHub", href: profile.socials.github },
    { label: "LinkedIn", href: profile.socials.linkedin },
  ]
  return (
    <main className="cv-desk">
      <article className="cv">
        <header>
          <div>
            <h1>{profile.name}</h1>
            <p>{profile.specialty}</p>
          </div>
          <address>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            <span>{profile.location}</span>
          </address>
        </header>

        <div className="cv-main">
          <p className="cv-summary">{resume.summary}</p>
          <section>
            <h2>Experience</h2>
            {resume.experience.map(job => (
              <div className="cv-item" key={job.period}>
                <h3><span>{job.role} <span className="cv-sub">{job.company}</span></span><time>{job.period}</time></h3>
                {job.points.map(point => <p key={point}>{point}</p>)}
              </div>
            ))}
          </section>
          <section>
            <h2>Selected projects</h2>
            {resume.projects.map(project => (
              <div className="cv-item" key={project.name}>
                <h3><span>{project.name}</span><a href={project.link}>{bare(project.link)}</a></h3>
                <p className="cv-sub">{project.kind}</p>
                <p>{project.text}</p>
                <p className="cv-stack">{project.stack}</p>
              </div>
            ))}
          </section>
        </div>

        <aside>
          <section>
            <h2>Skills</h2>
            {resume.skills.map(({ group, items }) => (
              <div className="cv-side" key={group}><h3>{group}</h3><p>{items}</p></div>
            ))}
          </section>
          <section>
            <h2>Education</h2>
            {resume.education.map(({ degree, school, period }) => (
              <div className="cv-side" key={degree}><h3>{degree}</h3><p>{school}</p><p>{period}</p></div>
            ))}
          </section>
          <section>
            <h2>Languages</h2>
            <p>{resume.languages}</p>
          </section>
          <section>
            <h2>Links</h2>
            {links.map(({ label, href }) => (
              <div className="cv-side" key={label}><h3>{label}</h3><a href={href}>{bare(href)}</a></div>
            ))}
          </section>
        </aside>
      </article>
    </main>
  )
}
