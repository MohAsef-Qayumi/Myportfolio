import Image from "next/image"
import { GraduationCap } from "lucide-react"
import { Section } from "@/components/section"
import { about, education, profile } from "@/data/profile"
import { Skills } from "./skills"

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid items-start gap-8 md:grid-cols-[28%_1fr] lg:grid-cols-[29%_1fr] lg:gap-16">
        <Image src={profile.photo} alt={profile.name} width={800} height={1186}
          sizes="(min-width: 768px) 350px, 244px"
          className="aspect-[4/5] w-full max-w-[244px] rounded-2xl object-cover md:max-w-none" />
        <div className="max-w-3xl">
          {about.map((text, i) => (
            <p key={text} className={i === 0 ? "text-xl leading-snug tracking-[-.03em] lg:text-2xl" : "mt-5 leading-relaxed text-muted"}>{text}</p>
          ))}
          {education.map(school => (
            <div key={school.degree} className="mt-7 flex gap-4 border-t border-line pt-6">
              <GraduationCap size={23} />
              <div>
                <h3 className="font-medium">{school.degree}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{school.school} · {school.period}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Skills />
    </Section>
  )
}
