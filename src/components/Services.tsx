import type { PointerEvent } from 'react'
import { PROJECT_TYPES, SERVICES } from '../data/content'
import { selectProjectType } from '../lib/events'
import { ArrowUpRight, ServiceGlyph } from './ui/icons'
import { Reveal, RevealLines } from './ui/Reveal'
import { SectionLabel } from './ui/SectionLabel'

function spotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-ink py-28 sm:py-36 lg:py-44">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="02">Services</SectionLabel>
            </Reveal>
            <RevealLines
              className="mt-10 font-display text-[clamp(2.3rem,5vw,4.5rem)] leading-[1.04] font-light tracking-[-0.035em]"
              lines={[
                <span id="services-title">Capabilities,</span>,
                <span className="text-mist">engineered end to end.</span>,
              ]}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="leading-relaxed text-mist">
              Six disciplines, one integrated team. We combine them to fit the problem — from a focused design sprint to
              a full product build.
            </p>
          </Reveal>
        </div>

        <ul className="mt-20 grid gap-px border border-ivory/[0.08] bg-ivory/[0.08] sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <li key={s.title} className="bg-ink">
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <a
                  href="#contact"
                  onPointerMove={spotlight}
                  onClick={() => selectProjectType(PROJECT_TYPES[i])}
                  className="group relative flex h-full min-h-[23rem] flex-col overflow-hidden p-8 transition-colors duration-700 hover:bg-[#0e0e0e] sm:p-10"
                  aria-label={`${s.title} — start a project`}
                >
                  {/* cursor spotlight */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgb(201 166 107 / 0.09), transparent 60%)',
                    }}
                  />
                  {/* top gold line */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-gold via-gold-bright to-transparent transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-x-100"
                  />

                  <div className="relative flex items-start justify-between">
                    <span className="font-display text-xs tracking-[0.2em] text-graphite tabular-nums transition-colors group-hover:text-gold">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <ServiceGlyph
                      name={s.icon}
                      className="size-11 text-ivory/70 transition-[color,transform] duration-700 ease-[var(--ease-luxe)] group-hover:-translate-y-1 group-hover:text-ivory"
                    />
                  </div>

                  <h3 className="relative mt-auto pt-16 font-display text-[1.45rem] leading-snug font-normal tracking-[-0.015em] text-ivory">
                    {s.title}
                  </h3>
                  <p className="relative mt-4 max-w-sm text-[0.95rem] leading-relaxed text-mist">{s.description}</p>

                  <div className="relative mt-8 flex items-center justify-between border-t border-ivory/[0.07] pt-5">
                    <span className="text-[0.7rem] tracking-[0.08em] text-graphite">{s.tags.join('  ·  ')}</span>
                    <span className="grid size-9 place-items-center border border-ivory/15 text-ivory/70 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
                      <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:rotate-45" />
                    </span>
                  </div>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
