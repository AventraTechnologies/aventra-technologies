import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { COMPANY, NAV_LINKS, SOCIALS } from '../data/content'
import { ButtonLink } from './ui/Button'
import { Logo } from './ui/Logo'
import { EASE } from './ui/Reveal'

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

// observe every section so the highlight clears inside sections without a nav link
const SECTION_IDS = ['home', 'about', 'services', 'projects', 'why', 'technology', 'process', 'contact']

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // close the menu if the viewport grows to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const solid = scrolled || open

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ease-[var(--ease-luxe)] ${
        solid
          ? 'border-b border-ivory/[0.07] bg-obsidian/75 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:text-obsidian"
      >
        Skip to content
      </a>

      <motion.nav
        aria-label="Primary"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        className={`mx-auto flex max-w-[1440px] items-center justify-between px-5 transition-[height] duration-700 ease-[var(--ease-luxe)] sm:px-8 lg:px-12 ${
          solid ? 'h-[72px]' : 'h-[88px]'
        }`}
      >
        <a href="#home" aria-label="Aventra Technologies — back to top" onClick={() => setOpen(false)}>
          <Logo size={solid ? 38 : 44} />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative block px-5 py-3 text-[0.78rem] tracking-[0.14em] uppercase transition-colors duration-500 ${
                    isActive ? 'text-ivory' : 'text-mist hover:text-ivory'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-5 bottom-1.5 h-px origin-left bg-gold transition-transform duration-500 ease-[var(--ease-luxe)] ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <ButtonLink href="#contact" className="!px-6 !py-3">
              Let’s Talk
            </ButtonLink>
          </span>

          <button
            ref={toggleRef}
            type="button"
            className="relative grid size-11 place-items-center border border-ivory/15 transition-colors hover:border-gold/60 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-px w-5 bg-ivory transition-all duration-500 ease-[var(--ease-luxe)] ${
                  open ? 'top-1/2 rotate-45 bg-gold-bright' : 'top-0'
                }`}
              />
              <span
                className={`absolute right-0 h-px bg-ivory transition-all duration-500 ease-[var(--ease-luxe)] ${
                  open ? 'top-1/2 w-5 -rotate-45 bg-gold-bright' : 'top-full w-3'
                }`}
              />
            </span>
          </button>
        </div>
      </motion.nav>
    </header>

      {/* rendered outside <header>: its backdrop-filter would otherwise trap this fixed panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: EASE }}
            className="blueprint-grid fixed inset-x-0 bottom-0 top-[72px] z-40 flex flex-col justify-between overflow-y-auto bg-obsidian px-6 pb-10 pt-10 sm:px-10 lg:hidden"
          >
            <ul className="flex flex-col">
              {NAV_LINKS.map((link, i) => (
                <li key={link.id} className="overflow-hidden border-b border-ivory/[0.07]">
                  <motion.a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.06 }}
                    className="flex items-baseline justify-between py-5 font-display text-4xl font-light text-ivory sm:text-5xl"
                  >
                    {link.label}
                    <span className="font-sans text-xs tracking-[0.2em] text-gold">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-12 space-y-6"
            >
              <ButtonLink href="#contact" onClick={() => setOpen(false)} className="w-full">
                Let’s Talk
              </ButtonLink>
              <div className="flex flex-wrap justify-between gap-4 text-sm text-mist">
                <a href={`mailto:${COMPANY.email}`} className="hover:text-gold-bright">
                  {COMPANY.email}
                </a>
                <div className="flex gap-5">
                  {SOCIALS.slice(0, 3).map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-gold-bright">
                      {s.label.split(' ')[0]}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
