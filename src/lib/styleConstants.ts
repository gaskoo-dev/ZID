import type { CSSProperties } from 'react'

export const badgeStyle: CSSProperties = {
  fontSize: '0.6875rem',
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  color: 'var(--brand-light)',
  background: 'rgba(182,157,144,0.12)',
  border: '1px solid rgba(182,157,144,0.25)',
  padding: '0.375rem 0.875rem',
  borderRadius: '999px',
}

export const badgeDotStyle: CSSProperties = {
  width: 4,
  height: 4,
  borderRadius: '50%',
  background: 'var(--brand-light)',
  display: 'inline-block',
}
