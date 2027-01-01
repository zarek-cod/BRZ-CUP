import { X } from 'lucide-react'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { Button } from '../ui/Button.tsx'

export function Modal({
  open,
  title,
  children,
  onClose,
  actions,
  returnFocus,
}: {
  open: boolean
  title: string
  children: ReactNode
  onClose: () => void
  actions?: ReactNode
  returnFocus?: () => HTMLElement | null
}) {
  const titleId = useId()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) {
      dialog.close()
      returnFocus?.()?.focus()
    }
  }, [open, returnFocus])

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <header>
        <h2 id={titleId}>{title}</h2>
        <Button
          variant="ghost"
          className="icon-button"
          aria-label="Cerrar diálogo"
          onClick={onClose}
        >
          <X aria-hidden="true" size={21} />
        </Button>
      </header>
      <div className="modal__content">{children}</div>
      {actions && <footer className="actions">{actions}</footer>}
    </dialog>
  )
}

export function ConfirmDialog({
  open,
  title,
  children,
  onClose,
  onConfirm,
  confirmLabel,
  destructive = false,
  returnFocus,
}: {
  open: boolean
  title: string
  children: ReactNode
  onClose: () => void
  onConfirm: () => void
  confirmLabel: string
  destructive?: boolean
  returnFocus?: () => HTMLElement | null
}) {
  return (
    <Modal
      open={open}
      title={title}
      onClose={onClose}
      {...(returnFocus && { returnFocus })}
      actions={
        <>
          <Button onClick={onClose}>Cancelar</Button>
          <Button
            variant={destructive ? 'danger' : 'primary'}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {children}
    </Modal>
  )
}
