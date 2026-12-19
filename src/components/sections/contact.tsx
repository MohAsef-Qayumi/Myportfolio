"use client"

import { useState } from "react"
import { ArrowUpRight, Loader2 } from "lucide-react"
import { Section } from "@/components/section"
import { profile } from "@/data/profile"

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string }

const emptyForm = { name: "", email: "", subject: "", message: "" }

export function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState<Status>({ kind: "idle" })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (status.kind !== "sending") setStatus({ kind: "idle" })
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus({ kind: "sending" })

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        setStatus({ kind: "error", message: data.error ?? "Failed to send message." })
        return
      }
      setForm(emptyForm)
      setStatus({ kind: "sent" })
    } catch {
      setStatus({ kind: "error", message: "Network error. Please try again." })
    }
  }

  return (
    <Section id="contact" title="Let’s talk">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="max-w-md text-2xl font-medium leading-snug tracking-tight sm:text-3xl">I’m open to remote roles and freelance projects.</p>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            Tell me what you’re working on and where you could use help. I usually reply within a day.
          </p>

          <dl className="mt-10 space-y-5 text-sm">
            <div>
              <dt className="eyebrow mb-1">Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className="link">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">Phone</dt>
              <dd>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="link">
                  {profile.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">Location</dt>
              <dd>
                {profile.location} <span className="text-muted">· from {profile.hometown}</span>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">Elsewhere</dt>
              <dd className="flex gap-5">
                {[
                  { label: "GitHub", href: profile.socials.github },
                  { label: "LinkedIn", href: profile.socials.linkedin },
                  { label: "X", href: profile.socials.x },
                ].map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                    {s.label} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit}>
          <fieldset disabled={status.kind === "sending"} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name">
                <input name="name" maxLength={100} required autoComplete="name" value={form.name} onChange={handleChange} className="field" />
              </Field>
              <Field label="Email">
                <input name="email" type="email" maxLength={200} required autoComplete="email" value={form.email} onChange={handleChange} className="field" />
              </Field>
            </div>
            <Field label="Subject">
              <input name="subject" maxLength={200} required value={form.subject} onChange={handleChange} className="field" />
            </Field>
            <Field label="Message">
              <textarea name="message" maxLength={5000} required rows={6} value={form.message} onChange={handleChange} className="field resize-y" />
            </Field>
          </fieldset>
          <div className="flex flex-wrap items-center gap-4 pt-5">
            <button type="submit" disabled={status.kind === "sending"} className="btn-primary disabled:opacity-60">
              {status.kind === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
              {status.kind === "sending" ? "Sending" : "Send message"}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status.kind === "sent" && <span className="text-accent">Thanks — your message is on its way.</span>}
              {status.kind === "error" && <span className="text-red-700 dark:text-red-400">{status.message}</span>}
            </p>
          </div>
        </form>
      </div>
    </Section>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted">{label}</span>
      {children}
    </label>
  )
}
