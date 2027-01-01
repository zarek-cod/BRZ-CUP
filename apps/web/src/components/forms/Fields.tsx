import { Upload } from 'lucide-react'
import { useId, useState, type ComponentProps, type ReactNode } from 'react'

type FieldLabel = { label: string; hint?: string }

function Field({
  label,
  hint,
  id,
  children,
}: FieldLabel & { id: string; children: ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && <small id={`${id}-hint`}>{hint}</small>}
    </div>
  )
}

export function TextField({
  label,
  hint,
  id,
  ...props
}: FieldLabel & ComponentProps<'input'>) {
  const fallbackId = useId()
  const inputId = id ?? fallbackId
  return (
    <Field id={inputId} label={label} {...(hint && { hint })}>
      <input
        id={inputId}
        aria-describedby={hint ? `${inputId}-hint` : undefined}
        {...props}
      />
    </Field>
  )
}

export function SelectField({
  label,
  hint,
  id,
  children,
  ...props
}: FieldLabel & ComponentProps<'select'>) {
  const fallbackId = useId()
  const inputId = id ?? fallbackId
  return (
    <Field id={inputId} label={label} {...(hint && { hint })}>
      <select
        id={inputId}
        aria-describedby={hint ? `${inputId}-hint` : undefined}
        {...props}
      >
        {children}
      </select>
    </Field>
  )
}

export function FileField({
  label,
  hint,
  id,
  onChange,
  ...props
}: FieldLabel & Omit<ComponentProps<'input'>, 'type' | 'multiple'>) {
  const fallbackId = useId()
  const inputId = id ?? fallbackId
  const [fileName, setFileName] = useState('')
  return (
    <Field id={inputId} label={label} {...(hint && { hint })}>
      <div className="file-control">
        <span className="file-control__choice" aria-hidden="true">
          <Upload size={16} /> Seleccionar archivo
        </span>
        <span className="file-control__name" aria-hidden="true">
          {fileName || 'Sin archivo'}
        </span>
        <input
          {...props}
          id={inputId}
          type="file"
          aria-describedby={hint ? `${inputId}-hint` : undefined}
          onChange={(event) => {
            setFileName(event.currentTarget.files?.[0]?.name ?? '')
            onChange?.(event)
          }}
        />
      </div>
    </Field>
  )
}
