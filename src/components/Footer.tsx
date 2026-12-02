import type { ReactNode } from 'react'
import { COMPANY, NAV_LINKS, PROJECT_TYPES, SERVICES, SOCIALS } from '../data/content'
import { selectProjectType } from '../lib/events'
import { ArrowUpRight } from './ui/icons'
import { Logo } from './ui/Logo'
import { Reveal } from './ui/Reveal'

const linkCls = 'text-[0.92rem] text-mist transition-colors duration-300 hover:text-gold-bright'

function Col({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow text-[0.6rem] text-gold">{title}</h2>
      <ul className="mt-6 space-y-3.5">{children}</ul>
    </div>
  )
}

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden border-t border-gold/20 bg-obsidian">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* sign-off */}
        <Reveal>
          <a
            href="#contact"
            className="group flex flex-col gap-8 border-b border-ivory/[0.08] py-20 sm:flex-row sm:items-end sm:justify-between lg:py-28"
          >
            <p className="font-display text-[clamp(2.4rem,6vw,5.5rem)] leading-[1] font-light tracking-[-0.045em] text-ivory">
              Let’s build
              <br />
              <span className="text-gold-gradient">what’s next.</span>
            </p>
            <span className="grid size-20 shrink-0 place-items-center rounded-full border border-gold/50 text-gold-bright transition-all duration-700 ease-[var(--ease-luxe)] group-hover:rotate-45 group-hover:bg-gold group-hover:text-obsidian sm:size-28">
              <ArrowUpRight className="size-6" />
            </span>
          </a>
        </Reveal>

        <div className="grid gap-14 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo size={56} />
            <p className="mt-7 max-w-sm leading-relaxed text-mist">
              A software engineering and digital product studio. We build, modernize and scale the digital products
              ambitious businesses depend on.
            </p>
            <p className="eyebrow mt-7 text-[0.58rem] text-graphite">Innovation · Engineering · Digital Excellence</p>
          </div>

          <div className="lg:col-span-2 lg:col-start-5">
            <Col title="Navigate">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className={linkCls}>
                    {l.label}
                  </a>
                </li>
              ))}
            </Col>
          </div>

          <div className="lg:col-span-3">
            <Col title="Services">
              {SERVICES.map((s, i) => (
                <li key={s.title}>
                  <a href="#contact" onClick={() => selectProjectType(PROJECT_TYPES[i])} className={linkCls}>
                    {s.title}
                  </a>
                </li>
              ))}
            </Col>
          </div>

          <div className="lg:col-span-3">
            <Col title="Connect">
              <li>
                <a href={`mailto:${COMPANY.email}`} className={linkCls}>
                  {COMPANY.email}
                </a>
              </li>
              <li>
                <a href={`tel:${COMPANY.phone.replace(/[^\d+]/g, '')}`} className={linkCls}>
                  {COMPANY.phone}
                </a>
              </li>
              <li className="text-[0.92rem] text-mist">{COMPANY.location}</li>
              <li className="flex flex-wrap gap-x-5 gap-y-2 pt-4">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 text-[0.8rem] text-ivory/80 transition-colors hover:text-gold-bright"
                  >
                    {s.label}
                    <ArrowUpRight className="size-2.5 opacity-50 transition-opacity group-hover:opacity-100" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </li>
            </Col>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-ivory/[0.08] py-8 text-xs text-graphite sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Aventra Technologies. All rights reserved.</p>
          <p className="hidden md:block">Projects shown are illustrative concepts.</p>
          <a href="#home" className="eyebrow inline-flex items-center gap-3 text-[0.58rem] transition-colors hover:text-gold-bright">
            Back to top
            <span aria-hidden className="inline-block -rotate-90">→</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
