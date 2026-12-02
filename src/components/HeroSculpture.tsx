import { motion, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion'

/**
 * An abstract, architectural "A" — an extruded chevron made of stacked SVG
 * outlines in CSS 3D space, orbited by thin gold rings. Inspired by (not a
 * copy of) the brand mark.
 */

const CHEVRON = 'M100 18 L182 182 L150 182 L100 82 L50 182 L18 182 Z'
const BAR = 'M76 142 L124 142 L131 156 L69 156 Z'
const DEPTH = 14 // number of extrusion slices
const SPACING = 7 // px between slices

export function HeroSculpture({ px, py }: { px: MotionValue<number>; py: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const rotY = useSpring(useTransform(px, [-1, 1], [-16, 16]), { stiffness: 60, damping: 18 })
  const rotX = useSpring(useTransform(py, [-1, 1], [10, -10]), { stiffness: 60, damping: 18 })

  return (
    <div className="relative aspect-square w-full select-none" aria-hidden>
      {/* shared gradients */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="av-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f3dfb4" />
            <stop offset=".35" stopColor="#d8b77d" />
            <stop offset=".7" stopColor="#a7834f" />
            <stop offset="1" stopColor="#d8b77d" />
          </linearGradient>
          <linearGradient id="av-face" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e9cf9c" stopOpacity=".55" />
            <stop offset=".45" stopColor="#c9a66b" stopOpacity=".16" />
            <stop offset="1" stopColor="#5a4428" stopOpacity=".05" />
          </linearGradient>
        </defs>
      </svg>

      {/* ambient light */}
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgb(201_166_107/0.22),transparent_65%)] blur-2xl" />
      <div className="absolute left-1/2 top-[4%] h-[80%] w-px origin-top -translate-x-1/2 bg-gradient-to-b from-transparent via-gold-bright/60 to-transparent [animation:beam_6s_ease-in-out_infinite]" />

      {/* blueprint ticks */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full text-ivory/20">
        <circle cx="200" cy="200" r="196" fill="none" stroke="currentColor" strokeWidth=".5" strokeDasharray="1 5" />
        {Array.from({ length: 48 }).map((_, i) => {
          const a = (i / 48) * Math.PI * 2
          const r1 = i % 4 === 0 ? 184 : 190
          return (
            <line
              key={i}
              x1={200 + Math.cos(a) * r1}
              y1={200 + Math.sin(a) * r1}
              x2={200 + Math.cos(a) * 196}
              y2={200 + Math.sin(a) * 196}
              stroke={i % 12 === 0 ? '#c9a66b' : 'currentColor'}
              strokeWidth=".6"
            />
          )
        })}
      </svg>

      <div className="absolute inset-0 [perspective:1400px]">
        <motion.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          style={reduce ? undefined : { rotateX: rotX, rotateY: rotY }}
        >
          <div
            className="absolute inset-0 [transform-style:preserve-3d]"
            style={{
              transform: 'rotateX(8deg) rotateY(-22deg)',
              animation: reduce ? undefined : 'sculpt-sway 16s ease-in-out infinite',
            }}
          >
            {/* orbit rings */}
            {[
              { inset: '6%', dur: 38, tilt: 72, op: 0.32 },
              { inset: '17%', dur: 26, tilt: 64, op: 0.2 },
            ].map((r, i) => (
              <div
                key={i}
                className="absolute rounded-full border border-gold"
                style={{
                  inset: r.inset,
                  opacity: r.op,
                  transform: `rotateX(${r.tilt}deg) rotateZ(0deg)`,
                  animation: reduce ? undefined : `orbit ${r.dur}s linear infinite ${i ? 'reverse' : ''}`,
                }}
              >
                <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-gold-bright shadow-[0_0_14px_3px_rgb(216_183_125/0.7)]" />
              </div>
            ))}

            {/* extruded chevron */}
            {Array.from({ length: DEPTH }).map((_, i) => {
              const z = (i - (DEPTH - 1)) * SPACING
              const front = i === DEPTH - 1
              const t = i / (DEPTH - 1)
              return (
                <svg
                  key={i}
                  viewBox="0 0 200 200"
                  className="absolute inset-[22%] h-[56%] w-[56%] overflow-visible"
                  style={{ transform: `translateZ(${z + 46}px)` }}
                >
                  <path
                    d={CHEVRON}
                    fill={front ? 'url(#av-face)' : 'none'}
                    stroke="url(#av-gold)"
                    strokeWidth={front ? 1.1 : 0.6}
                    strokeOpacity={front ? 1 : 0.12 + t * 0.35}
                    strokeLinejoin="miter"
                  />
                  <path
                    d={BAR}
                    fill={front ? 'url(#av-face)' : 'none'}
                    stroke="url(#av-gold)"
                    strokeWidth={front ? 1.1 : 0.6}
                    strokeOpacity={front ? 1 : 0.1 + t * 0.3}
                  />
                </svg>
              )
            })}

            {/* glowing apex node */}
            <div
              className="absolute left-1/2 top-[30%] size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff1d2] shadow-[0_0_24px_6px_rgb(216_183_125/0.65)]"
              style={{ transform: 'translateZ(48px)' }}
            />
          </div>
        </motion.div>
      </div>

      {/* floor reflection */}
      <div className="absolute bottom-[8%] left-1/2 h-[7%] w-[58%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgb(201_166_107/0.28),transparent_70%)] blur-md" />

      {/* annotations */}
      <div className="eyebrow absolute left-[2%] top-[8%] hidden text-[0.56rem] text-graphite sm:block">
        <span className="text-gold">AV</span> / Form 01
      </div>
      <div className="eyebrow absolute bottom-[6%] right-[2%] hidden text-right text-[0.56rem] text-graphite sm:block">
        Δ 63.4° · Precision
      </div>
    </div>
  )
}
