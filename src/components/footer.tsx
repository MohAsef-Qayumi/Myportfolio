import { profile } from "@/data/profile"

export function Footer() {
  return (
    <footer className="on-lapis py-8 text-[15px]">
      <div className="container flex flex-wrap items-center justify-between gap-4">
        <p className="text-white/80">© {new Date().getFullYear()} {profile.name}</p>
        <a href="#top" className="font-medium text-white/80 hover:text-white">Back to top</a>
      </div>
    </footer>
  )
}
