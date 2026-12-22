import { Github, Linkedin, Mail } from "lucide-react"
import { profile } from "@/data/profile"
import { HeroWork } from "../hero-work"

export function Hero() {
  return (
    <section id="top" className="on-lapis" aria-labelledby="headline">
      <div className="container grid items-center gap-14 pb-16 pt-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pb-24 lg:pt-16">
        <div>
          <p className="text-lg font-semibold">{profile.name}</p>
          <p className="mt-0.5 text-white/80">{profile.role}, {profile.location}</p>
          <h1 id="headline" className="display mt-7 text-[clamp(38px,4.7vw,62px)]">{profile.headline}</h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-white/85">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-solid">View projects</a>
            <a href={profile.resume} download="Mohammad-Asef-Qayumi-CV.pdf" className="btn-line">Download CV</a>
          </div>
          <div className="-ml-2.5 mt-6 flex gap-1">
            <a className="icon-button" href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={21} /></a>
            <a className="icon-button" href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={21} /></a>
            <a className="icon-button" href={`mailto:${profile.email}`} aria-label="Email Asef"><Mail size={21} /></a>
          </div>
        </div>
        <HeroWork />
      </div>
    </section>
  )
}
