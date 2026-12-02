import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { PROCESS } from '../data/content'
import { Reveal, RevealLines } from './ui/Reveal'
import { SectionLabel } from './ui/SectionLabel'

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 })

  return (
    <section id="process" aria-labelledby="process-title" className="relative overflow-hidden bg-ink py-28 sm:py-36 lg:py-44">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div
        aria-hidden
        className="absolute -right-[20%] top-1/2 h-[70vmax] w-[70vmax] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(201_166_107/0.06),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="06">Process</SectionLabel>
            </Reveal>
            <RevealLines
              className="mt-10 font-display text-[clamp(2.3rem,5vw,4.5rem)] leading-[1.04] font-light tracking-[-0.035em]"
              lines={[
                <span id="process-title">From first idea</span>,
                <span className="text-mist">to lasting impact.</span>,
              ]}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="leading-relaxed text-mist">
              A clear, collaborative path with defined milestones — so you always know where the project stands and
              what comes next.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className="relative mt-20 pl-10 sm:mt-28 lg:pl-0 lg:pt-14">
          {/* track + animated gold line (vertical on mobile, horizontal on desktop) */}
          <span aria-hidden className="absolute bottom-0 left-[5px] top-0 w-px bg-ivory/10 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[5px] lg:h-px lg:w-auto" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-[5px] top-0 w-px origin-top bg-gradient-to-b from-gold-bright via-gold to-gold/30 lg:hidden"
          />
          <motion.span
            aria-hidden
            style={{ scaleX: progress }}
            className="absolute left-0 right-0 top-[5px] hidden h-px origin-left bg-gradient-to-r from-gold-bright via-gold to-gold/30 lg:block"
          />

          <ol className="grid gap-14 lg:grid-cols-4 lg:gap-10">
          {PROCESS.map((p, i) => (
            <li key={p.step} className="relative">
              <Reveal delay={i * 0.12}>
                <span
                  aria-hidden
                  className="absolute -left-10 top-1 grid size-[11px] place-items-center border border-gold bg-ink lg:-top-14 lg:left-0"
                >
                  <span className="size-[3px] bg-gold-bright" />
                </span>
                <span
                  aria-hidden
                  className="block font-display text-[5.5rem] leading-none font-extralight tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(201_166_107/0.55)] sm:text-[7rem]"
                >
                  {p.step}
                </span>
                <h3 className="mt-6 font-display text-2xl font-normal tracking-[-0.02em] text-ivory">
                  <span className="sr-only">Step {p.step}: </span>
                  {p.title}
                </h3>
                <p className="mt-4 max-w-xs leading-relaxed text-mist">{p.description}</p>
              </Reveal>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
