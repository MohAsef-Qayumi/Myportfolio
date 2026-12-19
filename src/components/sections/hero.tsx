import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { profile } from "@/data/profile"
import { PointCloud } from "../point-cloud"

export function Hero() {
  const split = profile.name.lastIndexOf(" ")
  return (
    <section id="top" className="hero container" aria-labelledby="headline">
      <div className="hero-copy">
        <p className="availability"><span />{profile.availability}</p>
        <h1 id="headline">{profile.name.slice(0, split)}{" "}<br />{profile.name.slice(split + 1)}<span>.</span></h1>
        <p className="role">{profile.role}</p>
        <p className="intro">{profile.tagline}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">View projects <ArrowDown size={17} /></a>
          <a href={profile.resume} download="Mohammad-Asef-Qayumi-Resume.pdf" className="btn-ghost">
            Résumé <Download size={16} />
          </a>
        </div>
        <div className="hero-meta">
          <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>
          <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email Asef"><Mail /></a>
          <span><MapPin size={15} />{profile.location}</span>
        </div>
      </div>
      <PointCloud />
    </section>
  )
}
