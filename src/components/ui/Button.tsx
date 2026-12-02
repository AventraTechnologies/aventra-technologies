import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { ArrowIcon } from './icons'

type Variant = 'gold' | 'ghost'

const base =
  'group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden whitespace-nowrap px-7 py-4 text-[0.74rem] font-semibold tracking-[0.2em] uppercase disabled:cursor-not-allowed disabled:opacity-60'

const variants: Record<Variant, string> = {
  // metallic champagne fill; a light sweep crosses it on hover
  gold:
    'text-obsidian bg-[linear-gradient(115deg,#a7834f_0%,#d8b77d_40%,#c9a66b_70%,#9c7a48_100%)] shadow-[inset_0_1px_0_rgb(255_240_210/0.55),0_12px_40px_-14px_rgb(201_166_107/0.6)] transition-shadow duration-500 hover:shadow-[inset_0_1px_0_rgb(255_240_210/0.7),0_16px_50px_-10px_rgb(201_166_107/0.85)] before:absolute before:inset-y-0 before:-left-1/2 before:-z-0 before:w-1/3 before:-skew-x-12 before:bg-white/35 before:blur-md before:transition-transform before:duration-[900ms] before:ease-[var(--ease-luxe)] hover:before:translate-x-[420%]',
  ghost:
    'text-ivory border border-ivory/20 transition-colors duration-500 hover:border-gold/70 hover:text-gold-bright before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-gold/[0.07] before:transition-transform before:duration-700 before:ease-[var(--ease-luxe)] hover:before:scale-x-100',
}

function Inner({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span className="relative">{children}</span>
      {arrow && (
        <ArrowIcon className="relative size-3.5 transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:translate-x-1" />
      )}
    </>
  )
}

export function ButtonLink({
  variant = 'gold',
  arrow = true,
  className = '',
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; arrow?: boolean }) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </a>
  )
}

export function Button({
  variant = 'gold',
  arrow = true,
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; arrow?: boolean }) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <Inner arrow={arrow}>{children}</Inner>
    </button>
  )
}
