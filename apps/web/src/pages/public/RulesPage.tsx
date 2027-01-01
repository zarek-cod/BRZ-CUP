import { FileText } from 'lucide-react'
import { Alert, EmptyState } from '../../components/feedback/Feedback.tsx'
import { ButtonLink } from '../../components/ui/Button.tsx'
import { Card } from '../../components/ui/Card.tsx'
import { PageHeading } from '../../components/ui/PageHeading.tsx'
import { HomeLink } from '../../components/navigation/HomeLink.tsx'

export default function RulesPage() {
  return (
    <div className="container page-section narrow-page">
      <title>Reglamento | BRZ CUP</title>
      <PageHeading
        title="Reglamento del torneo"
        description="Las reglas y condiciones oficiales estarán disponibles en esta página."
      />
      <Card className="form-panel" aria-labelledby="reglamento-titulo">
        <div className="tool-panel-header">
          <div className="icon-tile">
            <FileText aria-hidden="true" size={24} />
          </div>
          <h2 id="reglamento-titulo">Documento oficial</h2>
        </div>
        <EmptyState title="Pendiente de publicación">
          El organizador todavía no ha publicado el reglamento.
        </EmptyState>
        <Alert title="Preparación del equipo">
          La guía de requisitos está disponible mientras se confirman las reglas
          oficiales.
        </Alert>
        <ButtonLink to="/#requisitos">Ver requisitos previstos</ButtonLink>
      </Card>
      <HomeLink />
    </div>
  )
}
