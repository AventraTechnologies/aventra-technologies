/** Tiny cross-component channel: service cards pre-select a project type in the contact form. */
const EVENT = 'aventra:project-type'

export function selectProjectType(type: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: type }))
}

export function onProjectTypeSelected(cb: (type: string) => void) {
  const handler = (e: Event) => cb((e as CustomEvent<string>).detail)
  window.addEventListener(EVENT, handler)
  return () => window.removeEventListener(EVENT, handler)
}
