import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { PROJECTS, type ProjectMock } from '../data/content'
import { ProjectMockup } from './mockups/Mockups'
import { ButtonLink } from './ui/Button'
import { ArrowUpRight } from './ui/icons'
import { EASE, Reveal, RevealLines } from './ui/Reveal'
import { SectionLabel } from './ui/SectionLabel'

type Project = (typeof PROJECTS)[number]

const DETAILS: Record<ProjectMock, { challenge: string; approach: string; focus: string[] }> = {
  finova: {
    challenge: 'Make complex financial data feel calm, legible and trustworthy on any device.',
    approach:
      'A restrained visual language with one accent colour, real-time charts streamed over WebSockets, and a typed API layer between ledger and interface.',
    focus: ['Real-time portfolio view', 'Accessible data visualisation', 'Bank-grade security patterns'],
  },
  nexus: {
    challenge: 'Unify dozens of operational signals into one workspace without overwhelming its users.',
    approach:
      'A modular dashboard system with role-based views, a GraphQL gateway aggregating services, and containerised deployments on Kubernetes.',
    focus: ['Role-based workspaces', 'Composable widget system', 'Multi-tenant architecture'],
  },
  lumina: {
    challenge: 'Turn raw data streams into forecasts that non-technical teams can trust and act on.',
    approach:
      'Forecasting and anomaly-detection models served through a Python API, with a natural-language layer that explains every prediction in plain terms.',
    focus: ['Natural-language queries', 'Explainable forecasts', 'Automated anomaly alerts'],
  },
  elevate: {
    challenge: 'Bring editorial, luxury storytelling to mobile commerce without sacrificing speed.',
    approach:
      'A headless storefront with server-rendered product pages, image-optimised galleries and a one-tap checkout flow.',
    focus: ['Mobile-first storytelling', 'Headless commerce architecture', 'Frictionless checkout'],
  },
}

function Stage({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['6%', '-6%'])

  // cursor-following "View" disc
  const cx = useMotionValue(0)
  const cy = useMotionValue(0)
  const sx = useSpring(cx, { stiffness: 300, damping: 30 })
  const sy = useSpring(cy, { stiffness: 300, damping: 30 })
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    cx.set(e.clientX - r.left)
    cy.set(e.clientY - r.top)
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className="group/stage relative overflow-hidden border border-ivory/[0.08] bg-[radial-gradient(ellipse_at_50%_30%,#17140f,#080808_70%)]"
    >
      <div aria-hidden className="blueprint-grid absolute inset-0 opacity-50" />
      <div
        aria-hidden
        className="absolute -inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
      />
      <span aria-hidden className="eyebrow absolute left-5 top-5 z-10 text-[0.55rem] text-graphite">
        {String(index + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
      </span>
      <span aria-hidden className="eyebrow absolute right-5 top-5 z-10 text-[0.55rem] text-gold/80">
        Concept
      </span>

      <motion.div style={{ y }} className="relative px-[6%] pb-[7%] pt-[11%]">
        <div className="transition-transform duration-[1200ms] ease-[var(--ease-luxe)] [transform:perspective(1600px)_rotateX(6deg)_scale(.97)] group-hover/stage:[transform:perspective(1600px)_rotateX(0deg)_scale(1)]">
          <div className="shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(201,166,107,0.06)]">
            <ProjectMockup id={project.id} />
          </div>
        </div>
      </motion.div>

      <motion.span
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none absolute left-0 top-0 z-20 -ml-11 -mt-11 hidden size-22 scale-50 place-items-center rounded-full bg-gold-bright text-[0.62rem] font-semibold tracking-[0.2em] text-obsidian opacity-0 transition-[opacity,scale] duration-500 ease-[var(--ease-luxe)] group-hover/stage:scale-100 group-hover/stage:opacity-100 [@media(hover:hover)]:grid"
      >
        VIEW
      </motion.span>
    </div>
  )
}

function ProjectRow({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const flip = index % 2 === 1
  return (
    <article className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12" aria-labelledby={`p-${project.id}`}>
      <Reveal y={50} className={`lg:col-span-8 ${flip ? 'lg:order-2' : ''}`}>
        {/* mouse shortcut; keyboard & screen-reader users get the "View Project" button below */}
        <div role="presentation" onClick={onOpen} className="cursor-pointer [@media(hover:hover)]:cursor-none">
          <Stage project={project} index={index} />
        </div>
      </Reveal>

      <Reveal delay={0.1} className={`lg:col-span-4 ${flip ? 'lg:order-1' : ''}`}>
        <p className="eyebrow flex items-center gap-3 text-[0.62rem] text-gold">
          <span aria-hidden className="h-px w-6 bg-gold" />
          {project.category}
        </p>
        <h3 id={`p-${project.id}`} className="mt-5 font-display text-5xl font-light tracking-[-0.04em] text-ivory sm:text-6xl">
          {project.title}
        </h3>
        <p className="mt-6 leading-relaxed text-mist">{project.description}</p>

        <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-ivory/[0.08] pt-6" aria-label="Technology stack">
          {project.stack.map((t) => (
            <li key={t} className="text-[0.72rem] tracking-[0.12em] text-ivory/70 uppercase">
              {t}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onOpen}
          className="group mt-10 inline-flex items-center gap-4 text-[0.74rem] font-semibold tracking-[0.2em] text-ivory uppercase"
        >
          <span className="relative">
            View Project<span className="sr-only"> — {project.title}</span>
            <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:scale-x-[0.3]" />
          </span>
          <span className="grid size-10 place-items-center rounded-full border border-gold/50 text-gold-bright transition-all duration-500 group-hover:bg-gold group-hover:text-obsidian">
            <ArrowUpRight className="size-3.5" />
          </span>
        </button>
      </Reveal>
    </article>
  )
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (project && !d.open) {
      d.showModal()
      document.body.style.overflow = 'hidden'
    }
    if (!project && d.open) d.close()
    return () => {
      document.body.style.overflow = ''
    }
  }, [project])

  const detail = project ? DETAILS[project.id] : null

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="dialog-title"
      className="m-auto max-h-[92vh] w-[min(1100px,94vw)] overflow-y-auto border border-gold/25 bg-ink p-0 text-ivory backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      {project && detail && (
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
          <div className="flex items-center justify-between border-b border-ivory/[0.08] px-6 py-4 sm:px-10">
            <p className="eyebrow text-[0.6rem] text-gold">Concept case study</p>
            <button
              type="button"
              onClick={onClose}
              className="grid size-10 place-items-center border border-ivory/15 text-mist transition-colors hover:border-gold hover:text-gold-bright"
              aria-label="Close case study"
            >
              <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                <path d="M2 2l12 12M14 2 2 14" />
              </svg>
            </button>
          </div>

          <div className="bg-[radial-gradient(ellipse_at_50%_20%,#17140f,#080808_70%)] px-6 py-10 sm:px-14 sm:py-14">
            <ProjectMockup id={project.id} />
          </div>

          <div className="grid gap-10 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:py-14">
            <div className="lg:col-span-5">
              <p className="eyebrow text-[0.6rem] text-mist">{project.category}</p>
              <h3 id="dialog-title" className="mt-4 font-display text-5xl font-light tracking-[-0.04em]">
                {project.title}
              </h3>
              <p className="mt-6 leading-relaxed text-mist">{project.description}</p>
            </div>
            <div className="space-y-8 lg:col-span-6 lg:col-start-7">
              <div>
                <h4 className="eyebrow text-[0.6rem] text-gold">The challenge</h4>
                <p className="mt-3 leading-relaxed text-ivory/90">{detail.challenge}</p>
              </div>
              <div>
                <h4 className="eyebrow text-[0.6rem] text-gold">Our approach</h4>
                <p className="mt-3 leading-relaxed text-ivory/90">{detail.approach}</p>
              </div>
              <div>
                <h4 className="eyebrow text-[0.6rem] text-gold">Design focus</h4>
                <ul className="mt-3 space-y-2">
                  {detail.focus.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-ivory/90">
                      <span aria-hidden className="size-1 rotate-45 bg-gold" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-ivory/[0.08] pt-6">
                {project.stack.map((t) => (
                  <span key={t} className="text-[0.72rem] tracking-[0.12em] text-mist uppercase">
                    {t}
                  </span>
                ))}
              </div>
              <ButtonLink href="#contact" onClick={onClose}>
                Discuss a similar project
              </ButtonLink>
              <p className="text-xs leading-relaxed text-graphite">
                Illustrative concept created to demonstrate our design and engineering approach — not a client
                engagement.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </dialog>
  )
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null)

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-28 sm:py-36 lg:py-44">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="03">Selected Work</SectionLabel>
            </Reveal>
            <RevealLines
              className="mt-10 font-display text-[clamp(2.6rem,6.4vw,6rem)] leading-[0.98] font-light tracking-[-0.045em]"
              lines={[
                <span id="projects-title">Selected Work.</span>,
                <span className="text-gold-gradient">Exceptional Results.</span>,
              ]}
            />
          </div>
          <Reveal className="lg:col-span-3 lg:col-start-10">
            <p className="text-sm leading-relaxed text-mist">
              A collection of product concepts that show how we think, design and engineer — across fintech, enterprise,
              AI and commerce.
            </p>
            <p className="eyebrow mt-4 text-[0.55rem] text-graphite">Illustrative concepts · Not client work</p>
          </Reveal>
        </div>

        <div className="mt-20 space-y-28 sm:mt-28 sm:space-y-36 lg:space-y-44">
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} onOpen={() => setOpen(p)} />
          ))}
        </div>
      </div>

      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  )
}
