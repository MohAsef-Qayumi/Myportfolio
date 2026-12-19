import { ArrowUp } from "lucide-react"
import { profile } from "@/data/profile"

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="container flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#top" className="inline-flex items-center gap-2 hover:text-fg">Back to top <ArrowUp size={15} /></a>
      </div>
    </footer>
  )
}
