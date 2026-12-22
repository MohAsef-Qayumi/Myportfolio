import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { ThemeProvider, themeScript } from "@/components/theme-provider"
import { profile, projects } from "@/data/profile"

const archivo = localFont({
  src: "../fonts/archivo.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
})

const title = `${profile.name}, ${profile.specialty}`
const description =
  "Mohammad Asef Qayumi builds AI translation tools, machine learning dashboards, full-stack web applications and Flutter apps for Android and iOS."
const url = "https://www.mohammadasef.tech"

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.specialty,
  url,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  sameAs: Object.values(profile.socials),
  knowsAbout: ["Machine learning", "Natural language processing", "Full-stack web development", "Mobile app development", "Flutter"],
}

const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url,
  mainEntity: personSchema,
  mentions: projects.map(project => ({
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.summary,
    url: project.live ?? project.repo,
    codeRepository: project.repo,
  })),
}

export const metadata: Metadata = {
  metadataBase: new URL(url),
  alternates: { canonical: "/" },
  title,
  description,
  authors: [{ name: profile.name }],
  openGraph: { title, description, type: "website", url, images: [{ url: "/preview.png", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", images: ["/preview.png"], creator: "@AsefQayumi7989" },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1b2c80" },
    { media: "(prefers-color-scheme: dark)", color: "#17256b" },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={archivo.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }} />
      </head>
      <body className="font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
