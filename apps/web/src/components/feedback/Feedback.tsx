import { CircleAlert, CircleCheck, Inbox, Info } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Tone } from '../ui/Badge.tsx'

export function Alert({
  title,
  children,
  tone = 'info',
}: {
  title: string
  children?: ReactNode
  tone?: Tone
}) {
  const Icon = tone === 'warning' || tone === 'error' ? CircleAlert : Info
  return (
    <div className={`notice tone--${tone}`}>
      <Icon aria-hidden="true" size={20} />
      <div>
        <strong>{title}</strong>
        {children && <div>{children}</div>}
      </div>
    </div>
  )
}

export function EmptyState({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="empty-state">
      <Inbox aria-hidden="true" size={25} />
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  )
}

export function LoadingIndicator({ label }: { label: string }) {
  return (
    <span className="loading-indicator" role="status">
      <span aria-hidden="true" />
      {label}
    </span>
  )
}

export function PageSkeleton() {
  return (
    <div className="container page-section">
      <LoadingIndicator label="Cargando página…" />
      <div className="skeleton" aria-hidden="true" />
    </div>
  )
}

export function Toast({ message }: { message: string }) {
  return (
    <p className={message ? 'toast' : undefined} role="status">
      {message && (
        <>
          <CircleCheck aria-hidden="true" size={20} />
          {message}
        </>
      )}
    </p>
  )
}
