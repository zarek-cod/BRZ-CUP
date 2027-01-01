import {
  ArrowUpRight,
  ClipboardList,
  FileText,
  Headphones,
  ShieldCheck,
  UsersRound,
} from 'lucide-react'
import { Card } from '../../components/ui/Card.tsx'
import { ButtonLink } from '../../components/ui/Button.tsx'
import { routes } from '../../config/routes.ts'
import { Reveal } from '../../effects/transitions/Reveal.tsx'

const requirements = [
  {
    icon: UsersRound,
    label: 'Plantilla de jugadores',
    details:
      'Cuatro titulares y hasta dos suplentes previstos. Ten a mano el nick y el ID de cada jugador.',
  },
  {
    icon: ShieldCheck,
    label: 'Identidad del equipo',
    details: 'Prepara el nombre, el TAG y un logo en formato PNG.',
  },
  {
    icon: Headphones,
    label: 'Contacto del capitán',
    details:
      'Ten un número de WhatsApp con código de país para futuras comunicaciones.',
  },
]

export function TournamentInfo() {
  return (
    <>
      <section
        className="container home-info"
        id="torneo"
        tabIndex={-1}
        aria-labelledby="torneo-titulo"
      >
        <Reveal className="home-info__intro">
          <h2 id="torneo-titulo">Información del torneo</h2>
          <p>
            Las fechas, el formato de competición y los cupos se publicarán
            cuando el organizador los confirme.
          </p>
        </Reveal>
        <div className="home-info__cards">
          <Reveal>
            <Card className="info-card" aria-label="Inscripción">
              <div className="icon-tile">
                <ClipboardList aria-hidden="true" size={23} />
              </div>
              <h3>Inscripción de equipos</h3>
              <p>
                Conoce las cuatro etapas y prepara los datos de tu plantilla.
              </p>
              <ButtonLink to={routes.registration} variant="ghost">
                Ver etapas <ArrowUpRight aria-hidden="true" size={17} />
              </ButtonLink>
            </Card>
          </Reveal>
          <Reveal>
            <Card className="info-card" aria-label="Reglamento">
              <div className="icon-tile">
                <FileText aria-hidden="true" size={23} />
              </div>
              <h3>Reglamento del torneo</h3>
              <p>Consulta dónde se publicarán las reglas oficiales.</p>
              <ButtonLink to={routes.rules} variant="ghost">
                Ver reglamento <ArrowUpRight aria-hidden="true" size={17} />
              </ButtonLink>
            </Card>
          </Reveal>
        </div>
      </section>
      <section
        className="requirements"
        id="requisitos"
        tabIndex={-1}
        aria-labelledby="requisitos-titulo"
      >
        <div className="container requirements__layout">
          <Reveal className="requirements__intro">
            <h2 id="requisitos-titulo">Requisitos de inscripción</h2>
            <p>Guía de preparación sujeta al reglamento oficial.</p>
          </Reveal>
          <Reveal>
            <ul className="requirement-list">
              {requirements.map(({ icon: Icon, label, details }) => (
                <li key={label}>
                  <Icon aria-hidden="true" size={23} />
                  <div>
                    <h3>{label}</h3>
                    <p>{details}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      <section
        className="container organizer"
        id="contacto"
        tabIndex={-1}
        aria-labelledby="contacto-titulo"
      >
        <div className="icon-tile">
          <Headphones aria-hidden="true" size={23} />
        </div>
        <div>
          <h2 id="contacto-titulo">Contacto del organizador</h2>
          <p>El canal oficial de contacto está pendiente de publicación.</p>
        </div>
      </section>
    </>
  )
}
