import Image from "next/image"
import { positives, runs } from "@/data/cardiosense"

const missed = runs.map(({ name, tp }) => ({ name, count: positives - tp }))
const [min, max] = [1650, 1725]

/** AsanBazar on the web and on a phone, with the CardioSense evaluation in front. */
export function HeroWork() {
  return (
    <div className="relative mx-auto aspect-[1.02] w-full max-w-[620px]">
      <div className="window absolute right-0 top-0 w-[90%]">
        <Image src="/projects/asanbazar-web.jpg" alt="AsanBazar marketplace website" width={1440} height={900}
          sizes="(min-width: 1024px) 560px, 88vw" priority />
      </div>
      <Image src="/projects/asanbazar-app-home.jpg" alt="AsanBazar mobile app" width={720} height={1460}
        sizes="190px" priority className="handset absolute bottom-0 left-0 w-[30%]" />
      <figure className="window absolute bottom-[3%] right-[2%] w-[62%] p-[3.5%] text-[#121833]">
        <figcaption className="text-[13px] leading-snug sm:text-[15px]">
          <span className="font-semibold">CardioSense model comparison</span>
          <span className="block text-[#4f5876]">Missed positives out of {positives.toLocaleString("en-US")}</span>
        </figcaption>
        <ul className="mt-2 text-[12px] sm:mt-3 sm:text-sm">
          {missed.map(({ name, count }, i) => (
            <li key={name} className="grid grid-cols-[7.4em_1fr_3em] items-center gap-2 py-[2.5px] sm:py-1">
              <span>{name}</span>
              <span aria-hidden className="relative h-px bg-[#d6dcea]">
                <span className={`absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${i ? "bg-[#1b2c80]" : "bg-[#12968d]"}`}
                  style={{ left: `${(100 * (count - min)) / (max - min)}%` }} />
              </span>
              <span className="text-right font-semibold tabular-nums">{count.toLocaleString("en-US")}</span>
            </li>
          ))}
        </ul>
      </figure>
    </div>
  )
}
