import { useState } from 'react'

/**
 * Official brand mark. The logo file must be placed at `public/logo.png`
 * (swap the path below if you use .svg/.webp). The image is shown as-is —
 * never cropped, recoloured or redrawn. If the file is missing, a plain
 * text wordmark is shown so the layout never breaks.
 */
export const LOGO_SRC = '/logo.png'

export function Logo({
  size = 44,
  withWordmark = true,
  className = '',
}: {
  size?: number
  withWordmark?: boolean
  className?: string
}) {
  const [failed, setFailed] = useState(false)

  return (
    <span className={`inline-flex items-center gap-3.5 ${className}`}>
      {!failed && (
        <img
          src={LOGO_SRC}
          alt={withWordmark ? '' : 'Aventra Technologies'}
          width={size}
          height={size}
          style={{ width: size, height: size }}
          className="shrink-0 object-contain"
          onError={() => setFailed(true)}
          decoding="async"
        />
      )}
      {(withWordmark || failed) && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[0.95rem] font-medium tracking-[0.42em] text-gold-bright">
            AVENTRA
          </span>
          <span className="mt-1.5 text-[0.52rem] font-medium tracking-[0.58em] text-mist">
            TECHNOLOGIES
          </span>
        </span>
      )}
    </span>
  )
}
