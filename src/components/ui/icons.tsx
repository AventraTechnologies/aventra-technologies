import type { SVGProps } from 'react'
import type { ServiceIcon } from '../../data/content'

type P = SVGProps<SVGSVGElement>

export function ArrowIcon(props: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden {...props}>
      <path d="M1 8h13M9 3l5 5-5 5" strokeLinecap="square" />
    </svg>
  )
}

export function ArrowUpRight(props: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden {...props}>
      <path d="M4 12 12 4M5.5 4H12v6.5" strokeLinecap="square" />
    </svg>
  )
}

/** Minimal line icons for the services grid — drawn on a 40px grid, 1.25 stroke. */
export function ServiceGlyph({ name, ...props }: P & { name: ServiceIcon }) {
  const common = {
    viewBox: '0 0 40 40',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.25,
    'aria-hidden': true,
    ...props,
  }
  switch (name) {
    case 'software':
      return (
        <svg {...common}>
          <path d="M14 12 6 20l8 8M26 12l8 8-8 8" />
          <path d="M22.5 8 17.5 32" className="text-gold" stroke="currentColor" />
        </svg>
      )
    case 'web':
      return (
        <svg {...common}>
          <rect x="5" y="8" width="30" height="24" />
          <path d="M5 14h30" />
          <circle cx="9" cy="11" r=".9" fill="currentColor" stroke="none" />
          <circle cx="12" cy="11" r=".9" fill="currentColor" stroke="none" />
          <path d="M11 20h10M11 25h18" className="text-gold" stroke="currentColor" />
        </svg>
      )
    case 'mobile':
      return (
        <svg {...common}>
          <rect x="12" y="4" width="16" height="32" rx="2.5" />
          <path d="M17.5 7.5h5" />
          <path d="M16 16h8M16 20h5" className="text-gold" stroke="currentColor" />
          <circle cx="20" cy="31.5" r="1" />
        </svg>
      )
    case 'ai':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="4" className="text-gold" stroke="currentColor" />
          <circle cx="8" cy="9" r="2" />
          <circle cx="32" cy="9" r="2" />
          <circle cx="8" cy="31" r="2" />
          <circle cx="32" cy="31" r="2" />
          <path d="M9.6 10.4 17 17M30.4 10.4 23 17M9.6 29.6 17 23M30.4 29.6 23 23M10 9h20M10 31h20" />
        </svg>
      )
    case 'cloud':
      return (
        <svg {...common}>
          <path d="M11 27a6 6 0 0 1-.6-11.97A9 9 0 0 1 27.7 13.6 6.7 6.7 0 0 1 29 27z" />
          <path d="M20 32v-9m0 0-3.5 3.5M20 23l3.5 3.5" className="text-gold" stroke="currentColor" />
        </svg>
      )
    case 'design':
      return (
        <svg {...common}>
          <path d="M20 5 34 33H6z" />
          <path d="M20 5v28" className="text-gold" stroke="currentColor" />
          <circle cx="20" cy="22" r="4.5" className="text-gold" stroke="currentColor" />
        </svg>
      )
  }
}
