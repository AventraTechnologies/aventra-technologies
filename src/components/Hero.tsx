import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, type PointerEvent } from 'react'
import { HeroSculpture } from './HeroSculpture'
import { ButtonLink } from './ui/Button'
import { EASE, RevealLines } from './ui/Reveal'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sculptY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-12%'])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set(((e.clientX - r.left) / r.width) * 2 - 1)
    py.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={onMove}
      aria-label="Introduction"
      className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* atmosphere */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="blueprint-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_45%,black,transparent)]" />
        <div className="absolute -right-[10%] -top-[20%] h-[80vmax] w-[80vmax] rounded-full bg-[radial-gradient(circle,rgb(201_166_107/0.12),transparent_60%)]" />
        <div className="absolute -bottom-[30%] -left-[20%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgb(232_227_218/0.04),transparent_60%)]" />
        {/* editorial column rules */}
        <div className="mx-auto grid h-full max-w-[1440px] grid-cols-4 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="border-l border-ivory/[0.04] last:border-r lg:col-span-3"
            />
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-5 pb-28 pt-32 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pt-28">
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.3 }}
            className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-mist"
          >
            <span aria-hidden className="h-px w-8 bg-gold" />
            Innovation <span className="text-gold">•</span> Engineering <span className="text-gold">•</span> Digital Excellence
          </motion.p>

          <RevealLines
            as="h1"
            immediate
            delay={0.45}
            className="mt-8 font-display text-[clamp(3.1rem,8vw,7.5rem)] leading-[0.95] font-light tracking-[-0.045em] text-ivory"
            lines={[
              'Building the',
              <>
                <span className="text-gold-gradient gold-sheen font-normal">Future</span> of
              </>,
              'Digital.',
            ]}
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 1 }}
            className="mt-9 max-w-xl text-base leading-relaxed text-mist sm:text-lg"
          >
            We transform ambitious ideas into powerful digital solutions through intelligent engineering,
            thoughtful design, and innovative technology.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: 1.15 }}
            className="mt-11 flex flex-col gap-4 sm:flex-row"
          >
            <ButtonLink href="#projects">Explore Our Work</ButtonLink>
            <ButtonLink href="#contact" variant="ghost">
              Start a Project
            </ButtonLink>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: sculptY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: EASE, delay: 0.2 }}
          className="pointer-events-none absolute right-[-38%] top-[14%] w-[100vw] max-w-[640px] opacity-25 sm:right-[-12%] sm:w-[80vw] lg:pointer-events-auto lg:relative lg:right-auto lg:top-auto lg:col-span-5 lg:w-full lg:max-w-none lg:opacity-100"
        >
          <HeroSculpture px={px} py={py} />
        </motion.div>
      </div>

      {/* bottom meta + scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.6 }}
        className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[1440px] items-end justify-between px-5 pb-8 sm:px-8 lg:px-12"
      >
        <p className="eyebrow hidden text-[0.6rem] text-graphite md:block">
          Software Engineering &amp; Digital Product Studio
        </p>
        <a
          href="#about"
          className="group mx-auto flex flex-col items-center gap-3 text-graphite transition-colors hover:text-gold-bright md:mx-0"
          aria-label="Scroll to introduction"
        >
          <span className="eyebrow text-[0.6rem]">Scroll</span>
          <span className="relative h-12 w-px overflow-hidden bg-ivory/10">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-gold [animation:scroll-cue_2.2s_cubic-bezier(.22,1,.36,1)_infinite]" />
          </span>
        </a>
        <p className="eyebrow hidden text-[0.6rem] text-graphite md:block">
          Engineered <span className="text-gold">—</span> with precision
        </p>
      </motion.div>
    </section>
  )
}
