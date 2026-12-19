import Image from "next/image"
import { Activity, Check, HeartPulse, Languages, RefreshCw, Stethoscope } from "lucide-react"
import type { Project } from "@/data/profile"

const artClasses = {
  translator: "art-translator",
  marketplace: "art-marketplace",
  models: "art-models",
  clinic: "art-clinic",
}

export function ProjectArt({ project }: { project: Project }) {
  if (!project.cover) return null
  return (
    <div aria-hidden="true" className={`art ${artClasses[project.cover]}`}>
      {project.cover === "translator" && (
        <>
          <svg viewBox="0 0 600 320" className="absolute inset-0 h-full w-full opacity-[0.14]" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="tiles" width="72" height="72" patternUnits="userSpaceOnUse">
                <path d="M0 0H72V72H0ZM36 0 72 36 36 72 0 36ZM0 15H15V0M57 0V15H72M72 57H57V72M15 72V57H0M15 15H57V57H15ZM36 6 66 36 36 66 6 36Z"
                  fill="none" stroke="#ffe6b1" strokeWidth="0.7" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#tiles)" />
          </svg>
          <div className="translation-sheet">
            <div><span lang="ar" dir="rtl">تُرجمان</span><span>Tarjuman</span></div>
            <p lang="ar" dir="rtl">العِلْمُ نُورٌ</p>
            <div><Languages size="3.5cqw" />English</div>
            <p>Knowledge is light.</p>
          </div>
        </>
      )}
      {project.cover === "marketplace" && project.images?.web && (
        <>
          <Image src={project.images.web} width={1440} height={900} alt="" sizes="(min-width: 768px) 470px, 83vw" className="web-preview" />
          {project.images.mobile?.[0] && (
            <Image src={project.images.mobile[0]} alt="" width={720} height={1460} sizes="140px" className="phone-preview" />
          )}
        </>
      )}
      {project.cover === "models" && (
        <>
          <div className="heart-title"><HeartPulse size="8cqw" strokeWidth={1.8} />CardioSense</div>
          <svg className="heartbeat" viewBox="0 0 600 114" fill="none">
            <path d="M-5 63 H63 l8 -9 9 9 H122 l6 11 9-40 10 61 8-32 H182 Q195 43 208 63 H254 l12 9 14-65 14 99 12-43 H339 Q360 27 379 63 H413 l8 11 13-53 10 68 8-26 H488 Q502 42 518 63 L610 63"
              stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </>
      )}
      {project.cover === "clinic" && (
        <div className="clinic-sheet">
          <div className="flex items-center gap-[1.4cqw] text-[4cqw] font-semibold tracking-tight text-teal-800">
            <Stethoscope size="5cqw" />Sehat
          </div>
          <div className="my-[3cqw] flex items-center justify-between">
            <span className="text-[3cqw] font-semibold">Patient queue</span>
            <span className="flex items-center gap-[.6cqw] text-[2cqw] text-teal-700"><Check size="2.4cqw" /> Synced</span>
          </div>
          {[Activity, Check, RefreshCw].map((Icon, i) => (
            <div className="clinic-item" key={i}>
              <span>0{i + 1}</span><div className="flex-1"><i style={{width: ["61%", "78%", "53%"][i]}} /><i /></div>
              <Icon size="3.3cqw" />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
