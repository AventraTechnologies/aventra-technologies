import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { STRENGTHS } from '../data/content'
import { EASE, Reveal, RevealLines } from './ui/Reveal'
import { SectionLabel } from './ui/SectionLabel'

const N = STRENGTHS.length

/** Six-segment precision dial; the active segment glows gold. */
function Dial({ active }: { active: number }) {
  const r = 120
  const gap = 6 // degrees
  const seg = 360 / N
  const arc = (i: number) => {
    const a0 = ((i * seg + gap / 2 - 90) * Math.PI) / 180
    const a1 = (((i + 1) * seg - gap / 2 - 90) * Math.PI) / 180
    return `M${150 + r * Math.cos(a0)} ${150 + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${150 + r * Math.cos(a1)} ${150 + r * Math.sin(a1)}`
  }
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full" aria-hidden>
      <circle cx="150" cy="150" r="140" fill="none" stroke="rgb(232 227 218 / 0.06)" />
      <circle cx="150" cy="150" r="96" fill="none" stroke="rgb(232 227 218 / 0.06)" strokeDasharray="1 5" />
      {STRENGTHS.map((_, i) => (
        <path
          key={i}
          d={arc(i)}
          fill="none"
          strokeWidth={i === active ? 2.5 : 1}
          stroke={i <= active ? '#c9a66b' : 'rgb(232 227 218 / 0.15)'}
          strokeOpacity={i === active ? 1 : i < active ? 0.45 : 1}
          style={{ transition: 'all .8s cubic-bezier(.22,1,.36,1)' }}
        />
      ))}
      <g
        style={{
          transform: `rotate(${active * seg + seg / 2}deg)`,
          transformOrigin: '150px 150px',
          transformBox: 'view-box',
          transition: 'transform .9s cubic-bezier(.22,1,.36,1)',
        }}
      >
        <line x1="150" y1="16" x2="150" y2="40" stroke="#d8b77d" strokeWidth="1.2" />
        <circle cx="150" cy="14" r="2.5" fill="#f3dfb4" />
      </g>
    </svg>
  )
}

export function WhyAventra() {
  const [active, setActive] = useState(0)
  const items = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index))
        })
      },
      { rootMargin: '-48% 0px -48% 0px' },
    )
    items.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="why" aria-labelledby="why-title" className="relative bg-ink py-28 sm:py-36 lg:py-0">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-0 lg:px-12">
        {/* left — sticky */}
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:border-r lg:border-ivory/[0.07] lg:pr-16">
          <Reveal>
            <SectionLabel index="04">Why Aventra</SectionLabel>
          </Reveal>
          <RevealLines
            className="mt-10 font-display text-[clamp(2.3rem,4.6vw,4.25rem)] leading-[1.04] font-light tracking-[-0.035em]"
            lines={[
              <span id="why-title">Built on principle.</span>,
              <span className="text-mist">Measured by trust.</span>,
            ]}
          />
          <Reveal>
            <p className="mt-8 max-w-md leading-relaxed text-mist">
              Six commitments shape how we engineer, communicate and partner — on every project, at every scale.
            </p>
          </Reveal>

          <div className="mt-14 hidden items-center gap-10 lg:flex">
            <div className="relative size-56 shrink-0 xl:size-64">
              <Dial active={active} />
              <div className="absolute inset-0 grid place-items-center">
                <div className="overflow-hidden text-center">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={active}
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: '-100%', opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="text-gold-gradient block font-display text-5xl font-light tabular-nums"
                    >
                      0{active + 1}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>
            <div aria-live="polite" className="min-w-0">
              <p className="eyebrow text-[0.58rem] text-graphite">Principle {active + 1} of {N}</p>
              <p className="mt-3 font-display text-xl text-ivory">{STRENGTHS[active].title}</p>
            </div>
          </div>
        </div>

        {/* right — scrolling list */}
        <ol className="lg:py-[30vh] lg:pl-16">
          {STRENGTHS.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => {
                items.current[i] = el
              }}
              data-index={i}
              className={`group border-t border-ivory/[0.08] py-10 transition-opacity duration-700 last:border-b sm:py-14 lg:min-h-[38vh] lg:py-16 ${
                active === i ? 'lg:opacity-100' : 'lg:opacity-35'
              }`}
            >
              <div className="flex items-baseline gap-6">
                <span
                  className={`font-display text-sm tabular-nums transition-colors duration-700 ${
                    active === i ? 'text-gold' : 'text-graphite'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-[clamp(1.6rem,2.8vw,2.5rem)] leading-tight font-light tracking-[-0.025em] text-ivory">
                    {s.title}
                  </h3>
                  <span
                    aria-hidden
                    className={`mt-5 block h-px origin-left bg-gradient-to-r from-gold to-transparent transition-transform duration-1000 ease-[var(--ease-luxe)] ${
                      active === i ? 'scale-x-100' : 'scale-x-0'
                    } w-40`}
                  />
                  <p className="mt-5 max-w-lg leading-relaxed text-mist">{s.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
