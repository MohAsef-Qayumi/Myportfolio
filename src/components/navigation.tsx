"use client"

import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { profile } from "@/data/profile"

const links = [
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id))
    function update() {
      const section = sections.filter(el => el && el.getBoundingClientRect().top <= window.innerHeight * 0.33).pop()
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(end ? "contact" : section?.id ?? "")
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <header className="on-lapis sticky top-0 z-40" onKeyDown={e => {
      if (open && e.key === "Escape") {
        setOpen(false)
        trigger.current?.focus()
      }
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
    }}>
      <nav className="container flex h-[68px] items-center gap-2 md:gap-8" aria-label="Main">
        <a className="mr-auto text-lg font-semibold tracking-tight" href="#top" onClick={() => setOpen(false)}>
          {profile.shortName}
        </a>
        <div id="nav-links" className={`nav-links md:flex md:gap-8 ${open ? "is-open" : ""}`}>
          {links.map(({ label, id }) => (
            <a key={id} href={`#${id}`} aria-current={id === active ? "location" : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href={profile.resume} target="_blank" rel="noopener">CV</a>
        </div>
        <ThemeToggle />
        <button type="button" ref={trigger} className="icon-button md:hidden"
          aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
          aria-controls="nav-links" onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
    </header>
  )
}
