import { TECH } from '../data/content'
import { Reveal, RevealLines } from './ui/Reveal'
import { SectionLabel } from './ui/SectionLabel'

export function TechStack() {
  return (
    <section id="technology" aria-labelledby="tech-title" className="relative py-28 sm:py-36 lg:py-44">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="05">Technology</SectionLabel>
            </Reveal>
            <RevealLines
              className="mt-10 font-display text-[clamp(2.3rem,5vw,4.5rem)] leading-[1.04] font-light tracking-[-0.035em]"
              lines={[
                <span id="tech-title">The elements</span>,
                <span className="text-mist">
                  of our <span className="text-gold-gradient">stack.</span>
                </span>,
              ]}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9">
            <p className="leading-relaxed text-mist">
              A deliberately curated set of proven technologies. We choose each one for reliability, longevity and fit —
              then combine them into systems that last.
            </p>
          </Reveal>
        </div>

        <Reveal y={40} className="mt-20">
          <ul className="grid grid-cols-2 gap-px border border-ivory/[0.08] bg-ivory/[0.08] sm:grid-cols-3 lg:grid-cols-6">
            {TECH.map((t, i) => (
              <li
                key={t.name}
                className="group relative aspect-square bg-obsidian p-4 transition-colors duration-700 hover:bg-[#0d0c0a] sm:p-5"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 border border-gold/0 transition-colors duration-500 group-hover:border-gold/50"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_45%,rgb(201_166_107/0.14),transparent_65%)]"
                />
                <div aria-hidden className="relative flex items-start justify-between text-[0.6rem] tracking-[0.12em] text-graphite">
                  <span className="tabular-nums transition-colors group-hover:text-gold">{String(i + 1).padStart(2, '0')}</span>
                  <span className="hidden uppercase xl:inline">{t.group}</span>
                </div>
                <div className="relative flex h-[calc(100%-2.75rem)] items-center justify-center">
                  <span
                    aria-hidden
                    className="font-display text-[clamp(2.4rem,5vw,3.5rem)] font-light tracking-[-0.04em] text-ivory/85 transition-all duration-700 ease-[var(--ease-luxe)] group-hover:-translate-y-1 group-hover:text-gold-bright"
                  >
                    {t.symbol}
                  </span>
                </div>
                <p className="absolute inset-x-4 bottom-4 truncate text-[0.72rem] tracking-[0.06em] text-mist transition-colors group-hover:text-ivory sm:inset-x-5 sm:bottom-5">
                  {t.name}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
