import type { ComponentProps } from 'react'
import { Link } from 'react-router'
import { routes } from '../../config/routes.ts'

export function BrandLogo(props: ComponentProps<'img'>) {
  return (
    <img
      src="/branding/LOGO_BRZ.B.webp"
      alt="BRZ SPORT"
      width={2048}
      height={1116}
      {...props}
    />
  )
}

export function BrandLink() {
  return (
    <Link className="brand-link" to={routes.home}>
      <BrandLogo alt="" />
      <span>
        BRZ <strong>CUP</strong>
      </span>
    </Link>
  )
}
