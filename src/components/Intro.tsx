import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { SectionLabel } from './ui/SectionLabel'
import { GoldRule, Reveal, RevealLines } from './ui/Reveal'

const PILLARS = [
  {
    k: 'Build',
    text: 'New products engineered from first principles — from MVP to enterprise platform.',
  },
  {
    k: 'Modernize',
    text: 'Legacy systems re-architected for speed, security and maintainability.',
  },
  {
    k: 'Scale',
    text: 'Infrastructure, performance and teams ready for the next order of magnitude.',
  },
]

function GeometryPlate() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rot = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -25, reduce ? 0 : 25])
  const rotInv = useTransform(rot, (v) => -v * 1.6)

  return (
    <div ref={ref} className="relative aspect-[4/5] w-full overflow-hidden border border-ivory/[0.07] bg-ink" aria-hidden>
      <div className="blueprint-grid absolute inset-0 opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgb(201_166_107/0.13),transparent_60%)]" />

      <motion.svg style={{ rotate: rot }} viewBox="0 0 400 500" className="absolute inset-0 h-full w-full">
        <g fill="none" stroke="#e8e3da" strokeOpacity=".14" strokeWidth=".75">
          <circle cx="200" cy="230" r="150" />
          <circle cx="200" cy="230" r="110" strokeDasharray="2 6" />
          <circle cx="200" cy="230" r="70" />
          <path d="M200 40v380M10 230h380" strokeDasharray="1 8" />
        </g>
      </motion.svg>

      <motion.svg style={{ rotate: rotInv }} viewBox="0 0 400 500" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="plate-gold" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#f3dfb4" />
            <stop offset=".5" stopColor="#c9a66b" />
            <stop offset="1" stopColor="#7d6038" />
          </linearGradient>
        </defs>
        <path d="M200 100 L313 295 L87 295 Z" fill="none" stroke="url(#plate-gold)" strokeWidth="1.1" />
        <path d="M200 140 L278 275 L122 275 Z" fill="none" stroke="#c9a66b" strokeOpacity=".35" strokeWidth=".75" />
        <circle cx="200" cy="100" r="3.5" fill="#f3dfb4" />
        <circle cx="313" cy="295" r="2.5" fill="#c9a66b" />
        <circle cx="87" cy="295" r="2.5" fill="#c9a66b" />
      </motion.svg>

      <div className="eyebrow absolute left-5 top-5 text-[0.55rem] text-graphite">
        Fig. 01 — <span className="text-gold">Structure</span>
      </div>
      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
        <span className="eyebrow text-[0.55rem] text-graphite">Strategy · Engineering · Design</span>
        <span className="font-display text-xs text-gold tabular-nums">∴</span>
      </div>
    </div>
  )
}

export function Intro() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 sm:py-36 lg:py-44">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionLabel index="01">About Aventra</SectionLabel>
        </Reveal>

        <RevealLines
          className="mt-10 max-w-5xl font-display text-[clamp(2.4rem,5.6vw,5.25rem)] leading-[1.02] font-light tracking-[-0.035em]"
          lines={[
            <span id="about-title">Technology with Purpose.</span>,
            <span className="text-mist">
              Innovation <span className="text-gold-gradient">without Limits.</span>
            </span>,
          ]}
        />

        <GoldRule className="mt-16 lg:mt-24" />

        <div className="mt-16 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5" y={40}>
            <GeometryPlate />
          </Reveal>

          <div className="flex flex-col justify-between gap-14 lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="text-xl leading-relaxed font-light text-ivory sm:text-2xl sm:leading-relaxed">
                Aventra Technologies is a software engineering and digital product studio. We help ambitious
                businesses <span className="text-gold-bright">build</span>,{' '}
                <span className="text-gold-bright">modernize</span>, and{' '}
                <span className="text-gold-bright">scale</span> the digital products their growth depends on.
              </p>
              <p className="mt-6 max-w-xl leading-relaxed text-mist">
                From the first architecture sketch to production at scale, a single senior team carries your product
                through strategy, design and engineering — with the rigor of an engineering firm and the craft of a
                design studio.
              </p>
            </Reveal>

            <Reveal>
              <figure className="relative border-l border-gold/60 pl-7 sm:pl-10">
                <span aria-hidden className="absolute -left-[3px] top-0 size-[5px] bg-gold" />
                <blockquote className="font-display text-lg leading-relaxed font-light text-ivory sm:text-[1.35rem] sm:leading-relaxed">
                  “We believe exceptional technology is built at the intersection of strategic thinking, engineering
                  excellence, and purposeful design.”
                </blockquote>
                <figcaption className="eyebrow mt-5 text-[0.6rem] text-gold">Our philosophy</figcaption>
              </figure>
            </Reveal>

            <dl className="grid border-t border-ivory/[0.08] sm:grid-cols-3">
              {PILLARS.map((p, i) => (
                <Reveal
                  key={p.k}
                  delay={i * 0.1}
                  className="border-b border-ivory/[0.08] py-7 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0"
                >
                  <dt className="flex items-baseline gap-3 font-display text-lg text-ivory">
                    <span className="text-[0.65rem] tracking-[0.2em] text-gold tabular-nums">0{i + 1}</span>
                    {p.k}
                  </dt>
                  <dd className="mt-3 text-sm leading-relaxed text-mist">{p.text}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
