import {
  ArrowDown,
  ArrowUpRight,
  CalendarClock,
  ScanLine,
  UsersRound,
} from 'lucide-react'
import { BrandLogo } from '../../components/ui/Brand.tsx'
import { ButtonLink } from '../../components/ui/Button.tsx'
import { Countdown } from '../../components/ui/Countdown.tsx'
import { routes } from '../../config/routes.ts'
import { ArenaAtmosphere } from '../../effects/ambient/ArenaAtmosphere.tsx'

export function TournamentHero() {
  return (
    <section className="tournament-hero" aria-labelledby="brz-cup">
      <ArenaAtmosphere />
      <div className="container">
        <div className="hero-lead">
          <div className="hero-copy">
            <p className="eyebrow">TORNEO ESPORTS</p>
            <h1 id="brz-cup">
              BRZ <span>CUP</span>
            </h1>
            <p className="hero-description">
              Reúne a tu equipo, revisa los requisitos y sigue tu inscripción
              desde un solo lugar.
            </p>
            <div className="hero-actions">
              <ButtonLink to={routes.registration} variant="primary">
                Inscripción de equipos{' '}
                <ArrowUpRight aria-hidden="true" size={19} />
              </ButtonLink>
              <ButtonLink to={routes.tracking} variant="secondary">
                <ScanLine aria-hidden="true" size={18} /> Consultar con código
              </ButtonLink>
            </div>
          </div>
          <div className="hero-mark">
            <BrandLogo className="hero-logo" fetchPriority="high" />
          </div>
        </div>
        <dl className="tournament-status" aria-label="Estado del torneo">
          <div className="tournament-status__item">
            <dt>
              <CalendarClock
                className="status-icon"
                aria-hidden="true"
                size={19}
              />
              Inscripciones
            </dt>
            <dd>
              <span className="status-dot" aria-hidden="true" /> Por anunciar
            </dd>
          </div>
          <div className="tournament-status__item">
            <dt>
              <UsersRound
                className="status-icon"
                aria-hidden="true"
                size={19}
              />
              Cupos disponibles
            </dt>
            <dd>Por confirmar</dd>
          </div>
          <div className="tournament-status__item tournament-status__timer">
            <dt>Cuenta regresiva</dt>
            <dd>Fecha por anunciar</dd>
            <dd className="timer-values">
              <Countdown target={null} />
            </dd>
          </div>
        </dl>
        <ButtonLink to="/#torneo" variant="ghost" className="hero-details">
          Información del torneo <ArrowDown aria-hidden="true" size={16} />
        </ButtonLink>
      </div>
    </section>
  )
}
