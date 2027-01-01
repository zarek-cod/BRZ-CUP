import { HelpCircle } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import { Button } from './Button.tsx'

export function Tooltip({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  const id = useId()
  const [open, setOpen] = useState(false)
  return (
    <div className="tooltip">
      <Button
        variant="ghost"
        className="icon-button"
        aria-label={label}
        aria-describedby={id}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') setOpen(true)
        }}
        onPointerLeave={(event) => {
          if (
            event.pointerType === 'mouse' &&
            document.activeElement !== event.currentTarget
          )
            setOpen(false)
        }}
        onClick={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false)
        }}
      >
        <HelpCircle aria-hidden="true" size={20} />
      </Button>
      <span id={id} role="tooltip" hidden={!open}>
        {children}
      </span>
    </div>
  )
}
