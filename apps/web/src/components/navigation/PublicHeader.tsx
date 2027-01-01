import { Menu, ScanLine } from 'lucide-react'
import { Link, NavLink } from 'react-router'
import { routes } from '../../config/routes.ts'
import { BrandLink } from '../ui/Brand.tsx'
import { ButtonLink } from '../ui/Button.tsx'
import { Dropdown } from './Dropdown.tsx'

function PublicLinks() {
  return (
    <>
      <Link to="/#torneo">Torneo</Link>
      <Link to="/#requisitos">Requisitos</Link>
      <NavLink to={routes.rules}>Reglamento</NavLink>
    </>
  )
}

export function PublicHeader() {
  return (
    <header className="public-header">
      <div className="container public-header__inner">
        <BrandLink />
        <nav className="public-nav" aria-label="Principal">
          <PublicLinks />
        </nav>
        <ButtonLink
          to={routes.tracking}
          variant="secondary"
          className="header-track"
        >
          <ScanLine aria-hidden="true" size={17} /> Consultar
        </ButtonLink>
        <Dropdown
          className="mobile-nav"
          label={
            <>
              <Menu aria-hidden="true" size={19} /> Menú
            </>
          }
        >
          <nav aria-label="Principal móvil">
            <PublicLinks />
            <NavLink to={routes.registration}>Inscripción</NavLink>
            <NavLink to={routes.tracking}>Consultar inscripción</NavLink>
          </nav>
        </Dropdown>
      </div>
    </header>
  )
}
