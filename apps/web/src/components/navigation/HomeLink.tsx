import { Link } from 'react-router'
import { routes } from '../../config/routes.ts'

export function HomeLink() {
  return (
    <Link className="control" to={routes.home}>
      Volver al inicio
    </Link>
  )
}
