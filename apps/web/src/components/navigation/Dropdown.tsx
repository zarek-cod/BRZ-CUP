import { useRef, type ReactNode } from 'react'

export function Dropdown({
  label,
  className = '',
  children,
}: {
  label: ReactNode
  className?: string
  children: ReactNode
}) {
  const details = useRef<HTMLDetailsElement>(null)
  const trigger = useRef<HTMLElement>(null)
  return (
    <details
      className={`dropdown ${className}`}
      ref={details}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !details.current?.open) return
        details.current.open = false
        trigger.current?.focus()
      }}
    >
      <summary ref={trigger} className="button button--secondary">
        {label}
      </summary>
      <div
        className="dropdown__items"
        onClick={(event) => {
          if (
            event.target instanceof Element &&
            event.target.closest('a') &&
            details.current
          ) {
            details.current.open = false
          }
        }}
      >
        {children}
      </div>
    </details>
  )
}
