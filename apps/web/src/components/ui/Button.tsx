import type { ComponentProps } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Appearance = { variant?: Variant }

function buttonClasses(variant: Variant, className?: string) {
  return ['button', `button--${variant}`, className].filter(Boolean).join(' ')
}

export function Button({
  variant = 'secondary',
  className,
  type = 'button',
  ...props
}: ComponentProps<'button'> & Appearance) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, className)}
      {...props}
    />
  )
}

export function ButtonLink({
  variant = 'secondary',
  className,
  ...props
}: ComponentProps<typeof Link> & Appearance) {
  return <Link className={buttonClasses(variant, className)} {...props} />
}
