import { Pause, Play } from 'lucide-react'
import { Link } from 'react-router'
import { ApiAvailability } from '../components/feedback/ApiAvailability.tsx'
import { BrandLink } from '../components/ui/Brand.tsx'
import { Button } from '../components/ui/Button.tsx'
import { routes } from '../config/routes.ts'
import { useVisualPreferences } from '../effects/VisualPreferences.tsx'
import { Copyright } from './PageShell.tsx'

export function PublicFooter() {
  const { preference, level, changePreference } = useVisualPreferences()
  const reducedBySystem = preference === 'full' && level === 'reduced'
  return (
    <footer className="page-footer public-footer">
      <div className="container">
        <div className="public-footer__row">
          <BrandLink />
          <nav aria-label="Pie de página">
            <Link to={routes.rules}>Reglamento</Link>
            <Link to="/#contacto">Contacto</Link>
            <Link to={routes.adminLogin}>Organización</Link>
          </nav>
        </div>
        <div className="public-footer__bottom">
          <Copyright />
          <div className="public-footer__controls">
            <Button
              variant="ghost"
              className="effect-toggle"
              onClick={() =>
                changePreference(preference === 'full' ? 'reduced' : 'full')
              }
              disabled={reducedBySystem}
            >
              {level === 'full' ? (
                <Pause size={14} aria-hidden="true" />
              ) : (
                <Play size={14} aria-hidden="true" />
              )}
              {reducedBySystem
                ? 'Movimiento reducido'
                : preference === 'full'
                  ? 'Reducir efectos'
                  : 'Activar efectos'}
            </Button>
            <ApiAvailability />
          </div>
        </div>
      </div>
    </footer>
  )
}
