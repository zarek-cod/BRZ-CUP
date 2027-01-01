import { Alert } from '../../components/feedback/Feedback.tsx'
import { PageHeading } from '../../components/ui/PageHeading.tsx'
import { RegistrationSteps } from '../../features/registrations/RegistrationSteps.tsx'

export default function RegistrationPage() {
  return (
    <div className="container page-section">
      <title>Inscripción de equipos | BRZ CUP</title>
      <PageHeading
        title="Inscripción de equipos"
        description="Recorre las etapas y prepara la información de tu equipo."
      />
      <Alert title="Inscripciones por anunciar" tone="warning">
        Vista previa del formulario. Los campos y el envío se habilitarán cuando
        abra el registro.
      </Alert>
      <RegistrationSteps />
    </div>
  )
}
