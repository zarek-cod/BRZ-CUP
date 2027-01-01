import {
  ArrowUpRight,
  LayoutDashboard,
  Settings2,
  UserRoundCog,
  UsersRound,
} from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { Badge } from '../components/ui/Badge.tsx'
import { BrandLink } from '../components/ui/Brand.tsx'
import { ButtonLink } from '../components/ui/Button.tsx'
import { routes } from '../config/routes.ts'
import { RouteContent } from '../effects/transitions/RouteContent.tsx'
import { PageShell } from './PageShell.tsx'

const links = [
  { title: 'Resumen', hash: '', icon: LayoutDashboard },
  { title: 'Equipos', hash: '#equipos', icon: UsersRound },
  { title: 'Ajustes', hash: '#ajustes', icon: Settings2 },
]

export default function AdminLayout() {
  const { pathname, hash } = useLocation()
  return (
    <PageShell
      className="admin-shell"
      header={
        <header className="admin-top">
          <div className="container admin-top__inner">
            <BrandLink />
            <span className="admin-top__context">
              <UserRoundCog aria-hidden="true" size={17} /> Organización
            </span>
            <Badge tone="info">Vista previa</Badge>
          </div>
        </header>
      }
    >
      <div className="container admin-grid">
        <aside className="admin-sidebar">
          <nav aria-label="Administración">
            {links.map(({ title, hash: section, icon: Icon }) => (
              <Link
                to={`${routes.admin}${section}`}
                key={title}
                aria-current={
                  pathname === routes.admin && hash === section
                    ? 'location'
                    : undefined
                }
              >
                <Icon aria-hidden="true" size={19} />
                {title}
              </Link>
            ))}
          </nav>
          <NavLink to={routes.adminLogin} className="admin-login-link">
            Acceso del organizador
          </NavLink>
          <ButtonLink
            to={routes.home}
            variant="ghost"
            className="admin-site-link"
          >
            Sitio del torneo <ArrowUpRight aria-hidden="true" size={17} />
          </ButtonLink>
        </aside>
        <div className="admin-content">
          <RouteContent>
            <Outlet />
          </RouteContent>
        </div>
      </div>
    </PageShell>
  )
}
