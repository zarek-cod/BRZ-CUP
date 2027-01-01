import type { ReactNode } from 'react'

export type Tone = 'neutral' | 'info' | 'warning' | 'success' | 'error'

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode
  tone?: Tone
}) {
  return <span className={`badge tone--${tone}`}>{children}</span>
}
