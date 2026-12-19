"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { profile } from "@/data/profile"

const links = [
  { label: "Home", id: "top" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "About", id: "about" },
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("top")
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const sections = [...links.map(({ id }) => id), "contact"].map(id => document.getElementById(id))
    function update() {
      const section = sections.filter(el => el && el.getBoundingClientRect().top <= window.innerHeight * 0.33).pop()
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(end ? "contact" : section?.id ?? "top")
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
    <header className="site-header" onKeyDown={e => {
      if (open && e.key === "Escape") {
        setOpen(false)
        trigger.current?.focus()
      }
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
    }}>
      <nav className="container nav" aria-label="Main">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <svg aria-hidden="true" viewBox="0 0 36 26" width="37" height="27">
            <path fill="currentColor" d="M0 25 13 1h7L7 25zm10.5 0L21 5.4 31.5 25h-7L21 18.2 17.5 25z" />
            <circle cx="32" cy="4.5" r="3.6" fill="var(--signal)" />
          </svg>
          {profile.shortName}
        </a>
        <div className="nav-actions">
          <ThemeToggle />
          <a href="#contact" className="btn-primary" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={16} />
          </a>
          <button type="button" ref={trigger} className="menu-trigger icon-button md:hidden"
            aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            aria-controls="nav-links" onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        <div id="nav-links" className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map(({ label, id }) => (
            <a key={id} href={`#${id}`} aria-current={id === active ? "location" : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
      </nav>
    </header>
  )
}
