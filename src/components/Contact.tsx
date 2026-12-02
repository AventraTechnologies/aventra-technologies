import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { COMPANY, PROJECT_TYPES } from '../data/content'
import { onProjectTypeSelected } from '../lib/events'
import { Button } from './ui/Button'
import { EASE, Reveal, RevealLines } from './ui/Reveal'
import { SectionLabel } from './ui/SectionLabel'

type Fields = { name: string; email: string; company: string; type: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const EMPTY: Fields = { name: '', email: '', company: '', type: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!f.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (!f.type) e.type = 'Please choose a project type.'
  if (f.message.trim().length < 20) e.message = 'Please tell us a little more (at least 20 characters).'
  return e
}

function Field({
  label,
  error,
  optional,
  children,
  id,
}: {
  label: string
  error?: string
  optional?: boolean
  id: string
  children: ReactNode
}) {
  return (
    <div className="group relative">
      <label htmlFor={id} className="eyebrow flex justify-between text-[0.6rem] text-mist">
        <span>{label}</span>
        {optional && <span className="tracking-[0.15em] text-graphite normal-case">Optional</span>}
      </label>
      {children}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[var(--ease-luxe)] group-focus-within:scale-x-100"
      />
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute -bottom-6 left-0 text-xs text-[#e0a37a]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls =
  'mt-3 block w-full border-0 border-b border-ivory/15 bg-transparent pb-3 pt-1 text-lg font-light text-ivory placeholder:text-graphite/70 focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-[#e0a37a]/60 transition-colors'

export function Contact() {
  const uid = useId()
  const id = (k: string) => `${uid}-${k}`
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mailto' | 'error'>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => onProjectTypeSelected((type) => setFields((f) => ({ ...f, type }))), [])

  const set = (k: keyof Fields) => (v: string) => {
    const next = { ...fields, [k]: v }
    setFields(next)
    if (touched) setErrors(validate(next))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    const errs = validate(fields)
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus()
      return
    }

    if (COMPANY.formEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(COMPANY.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(fields),
        })
        if (!res.ok) throw new Error(String(res.status))
        setStatus('sent')
        setFields(EMPTY)
        setTouched(false)
      } catch {
        setStatus('error')
      }
      return
    }

    // No endpoint configured — hand the inquiry to the visitor's email client.
    const subject = `Project inquiry — ${fields.type}${fields.company ? ` · ${fields.company}` : ''}`
    const body = [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      fields.company && `Company: ${fields.company}`,
      `Project type: ${fields.type}`,
      '',
      fields.message,
    ]
      .filter((l) => l !== '')
      .join('\n')
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('mailto')
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="grain relative isolate overflow-hidden py-28 sm:py-36 lg:py-44">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="blueprint-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_20%_40%,black,transparent)]" />
        <div className="absolute -left-[15%] top-[10%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,rgb(201_166_107/0.13),transparent_58%)]" />
      </div>
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="mx-auto grid max-w-[1440px] gap-20 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionLabel index="07">Contact</SectionLabel>
          </Reveal>
          <RevealLines
            className="mt-10 font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[1] font-light tracking-[-0.045em]"
            lines={[
              <span id="contact-title">Have an Idea?</span>,
              <span className="text-mist">Let’s Make It</span>,
              <span className="text-gold-gradient gold-sheen">Extraordinary.</span>,
            ]}
          />
          <Reveal>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-mist">
              Let’s discuss your next digital product, ambitious project, or technology challenge.
            </p>
          </Reveal>

          <Reveal>
            <dl className="mt-14 divide-y divide-ivory/[0.08] border-y border-ivory/[0.08]">
              {[
                ['Email', <a href={`mailto:${COMPANY.email}`} className="transition-colors hover:text-gold-bright">{COMPANY.email}</a>],
                ['Phone', <a href={`tel:${COMPANY.phone.replace(/[^\d+]/g, '')}`} className="transition-colors hover:text-gold-bright">{COMPANY.phone}</a>],
                ['Studio', COMPANY.location],
                ['Hours', COMPANY.hours],
              ].map(([k, v]) => (
                <div key={k as string} className="flex items-baseline justify-between gap-6 py-5">
                  <dt className="eyebrow text-[0.6rem] text-gold">{k}</dt>
                  <dd className="text-right text-ivory/90">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7" y={40}>
          <div className="relative border border-ivory/[0.09] bg-ink/80 p-7 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-sm sm:p-12">
            <span aria-hidden className="absolute left-0 top-0 h-px w-24 bg-gold" />
            <span aria-hidden className="absolute left-0 top-0 h-24 w-px bg-gold" />
            <span aria-hidden className="absolute bottom-0 right-0 h-px w-24 bg-gold/50" />
            <span aria-hidden className="absolute bottom-0 right-0 h-24 w-px bg-gold/50" />

            <AnimatePresence mode="wait" initial={false}>
              {status === 'sent' || status === 'mailto' ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="flex min-h-[32rem] flex-col items-start justify-center"
                  role="status"
                >
                  <span className="grid size-14 place-items-center rounded-full border border-gold/60 text-gold-bright">
                    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <h3 className="mt-8 font-display text-3xl font-light">
                    {status === 'sent' ? 'Thank you — inquiry received.' : 'Almost there.'}
                  </h3>
                  <p className="mt-4 max-w-md leading-relaxed text-mist">
                    {status === 'sent'
                      ? 'We’ll review your project and be in touch shortly.'
                      : `Your email app should have opened with your inquiry ready to send. If it didn’t, email us directly at ${COMPANY.email}.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="eyebrow mt-10 text-[0.62rem] text-gold underline-offset-8 hover:underline"
                  >
                    {status === 'sent' ? 'Send another inquiry' : 'Back to the form'}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-11"
                  aria-label="Project inquiry"
                >
                  <div className="grid gap-11 sm:grid-cols-2 sm:gap-8">
                    <Field label="Name" id={id('name')} error={errors.name}>
                      <input
                        id={id('name')}
                        data-field="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={fields.name}
                        onChange={(e) => set('name')(e.target.value)}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? `${id('name')}-error` : undefined}
                        className={inputCls}
                      />
                    </Field>
                    <Field label="Email" id={id('email')} error={errors.email}>
                      <input
                        id={id('email')}
                        data-field="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        placeholder="you@company.com"
                        value={fields.email}
                        onChange={(e) => set('email')(e.target.value)}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? `${id('email')}-error` : undefined}
                        className={inputCls}
                      />
                    </Field>
                  </div>

                  <Field label="Company" id={id('company')} optional>
                    <input
                      id={id('company')}
                      type="text"
                      autoComplete="organization"
                      placeholder="Company or organisation"
                      value={fields.company}
                      onChange={(e) => set('company')(e.target.value)}
                      className={inputCls}
                    />
                  </Field>

                  <fieldset
                    className="relative"
                    aria-describedby={errors.type ? `${id('type')}-error` : undefined}
                  >
                    <legend className="eyebrow text-[0.6rem] text-mist">Project type</legend>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      {PROJECT_TYPES.map((t, i) => {
                        const checked = fields.type === t
                        return (
                          <label
                            key={t}
                            className={`cursor-pointer border px-4 py-2.5 text-[0.82rem] transition-all duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold-bright ${
                              checked
                                ? 'border-gold bg-gold/[0.12] text-gold-bright'
                                : 'border-ivory/15 text-mist hover:border-ivory/40 hover:text-ivory'
                            }`}
                          >
                            <input
                              type="radio"
                              name={id('type')}
                              value={t}
                              checked={checked}
                              onChange={() => set('type')(t)}
                              data-field={i === 0 ? 'type' : undefined}
                              className="sr-only"
                            />
                            {t}
                          </label>
                        )
                      })}
                    </div>
                    <AnimatePresence>
                      {errors.type && (
                        <motion.p
                          id={`${id('type')}-error`}
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="absolute -bottom-7 left-0 text-xs text-[#e0a37a]"
                        >
                          {errors.type}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </fieldset>

                  <Field label="Project description" id={id('message')} error={errors.message}>
                    <textarea
                      id={id('message')}
                      data-field="message"
                      rows={4}
                      placeholder="Goals, scope, timeline — whatever you have so far."
                      value={fields.message}
                      onChange={(e) => set('message')(e.target.value)}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? `${id('message')}-error` : undefined}
                      className={`${inputCls} resize-none`}
                    />
                  </Field>

                  <div className="flex flex-col-reverse items-start gap-6 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-xs text-xs leading-relaxed text-graphite" aria-live="polite">
                      {status === 'error'
                        ? `Something went wrong sending your inquiry. Please try again or email ${COMPANY.email}.`
                        : 'Your details are used only to respond to your inquiry.'}
                    </p>
                    <Button type="submit" disabled={status === 'sending'} className="w-full sm:w-auto">
                      {status === 'sending' ? 'Sending…' : 'Send Inquiry'}
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
