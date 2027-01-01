import { ArrowLeft } from 'lucide-react'
import { routes } from '../../config/routes.ts'
import { ButtonLink } from '../ui/Button.tsx'

export function HomeLink() {
  return (
    <ButtonLink to={routes.home}>
      <ArrowLeft aria-hidden="true" size={18} /> Volver al inicio
    </ButtonLink>
  )
}
