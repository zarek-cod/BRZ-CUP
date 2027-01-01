import { ScanLine } from 'lucide-react'
import { Alert } from '../../components/feedback/Feedback.tsx'
import { TextField } from '../../components/forms/Fields.tsx'
import { HomeLink } from '../../components/navigation/HomeLink.tsx'
import { Button } from '../../components/ui/Button.tsx'
import { Card } from '../../components/ui/Card.tsx'
import { PageHeading } from '../../components/ui/PageHeading.tsx'
import { Tooltip } from '../../components/ui/Tooltip.tsx'

export default function TrackingPage() {
  return (
    <div className="container page-section narrow-page">
      <title>Consultar inscripción | BRZ CUP</title>
      <PageHeading
        title="Consultar inscripción"
        description="Aquí podrás revisar el estado con el código de tu inscripción."
      />
      <Card className="form-panel" aria-labelledby="consulta-titulo">
        <div className="tool-panel-header">
          <div className="icon-tile">
            <ScanLine aria-hidden="true" size={24} />
          </div>
          <h2 id="consulta-titulo">Código de inscripción</h2>
          <Tooltip label="Ayuda del código">
            El código se entregará al capitán después de enviar una inscripción
            válida.
          </Tooltip>
        </div>
        <Alert title="Consulta por habilitar">
          Podrás usar un código cuando el torneo acepte inscripciones.
        </Alert>
        <TextField
          disabled
          label="Código de consulta"
          placeholder="Ingresa tu código"
          autoComplete="off"
          spellCheck={false}
        />
        <Button variant="primary" disabled>
          Consultar estado
        </Button>
      </Card>
      <HomeLink />
    </div>
  )
}
