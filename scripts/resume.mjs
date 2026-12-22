// Prints /resume to public/resume.pdf. Needs a running site and Chrome:
//   npm run build && npm start      (in one terminal)
//   npm run resume                  (in another)
// Set CHROME to the browser path if it is not found, and SITE for a different address.
import { execFileSync } from "node:child_process"
import { existsSync } from "node:fs"

const candidates = [
  process.env.CHROME,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
]
const chrome = candidates.find(path => path && existsSync(path))
if (!chrome) throw new Error("Chrome not found. Set CHROME to its path.")

const flags = ["--headless", "--no-pdf-header-footer", "--print-to-pdf=public/resume.pdf"]
if (process.getuid?.() === 0) flags.push("--no-sandbox")
execFileSync(chrome, [...flags, `${process.env.SITE ?? "http://localhost:3000"}/resume`], { stdio: "inherit" })
