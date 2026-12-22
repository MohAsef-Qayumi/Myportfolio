import Image from "next/image"
import { Section } from "@/components/section"
import { about, profile, skills } from "@/data/profile"

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-10 md:grid-cols-12">
        <Image src={profile.photo} alt={profile.name} width={756} height={1344}
          sizes="(min-width: 768px) 32vw, 300px"
          className="aspect-square w-full max-w-[300px] rounded-lg object-cover object-[50%_34%] md:col-span-4 md:max-w-none" />
        <div className="md:col-span-8 lg:pl-8">
          <p className="max-w-[60ch] text-xl leading-relaxed">{about.intro}</p>
          <h3 className="mt-10 text-lg font-semibold">Technical skills</h3>
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {skills.map(({ group, items }) => (
              <div key={group} className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[180px_1fr]">
                <dt className="font-medium">{group}</dt>
                <dd className="text-muted">{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
