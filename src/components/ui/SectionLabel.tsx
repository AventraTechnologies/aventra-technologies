/** "(02) — Services" style index label used at the top of each section. */
export function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="eyebrow flex items-center gap-4 text-mist">
      <span className="font-display text-gold tabular-nums tracking-[0.2em]">{index}</span>
      <span aria-hidden className="h-px w-10 bg-gold/50" />
      <span>{children}</span>
    </p>
  )
}
