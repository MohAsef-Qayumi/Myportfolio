import Image from "next/image"
import { Section } from "@/components/section"
import { about, profile } from "@/data/profile"
import { Skills } from "./skills"

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid items-start gap-8 md:grid-cols-[32%_1fr] lg:gap-16">
        <Image src={profile.photo} alt={profile.name} width={756} height={1344}
          sizes="(min-width: 1200px) 392px, (min-width: 768px) 32vw, 300px"
          className="aspect-square w-full max-w-[300px] rounded-2xl object-cover object-[50%_34%] md:max-w-none" />
        <div className="max-w-3xl">
          <p className="text-xl leading-snug tracking-[-.03em] lg:text-2xl">{about.intro}</p>
          <dl className="mt-7 divide-y divide-line border-t border-line">
            {about.work.map(({ label, detail }) => (
              <div key={label} className="grid gap-2 py-5 last:pb-0 lg:grid-cols-[170px_1fr] lg:gap-5">
                <dt className="font-medium tracking-tight">{label}</dt>
                <dd className="text-[15px] leading-relaxed text-muted">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <Skills />
    </Section>
  )
}
