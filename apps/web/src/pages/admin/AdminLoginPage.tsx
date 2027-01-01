import { ArrowUpRight, LockKeyhole } from 'lucide-react'
import { Alert } from '../../components/feedback/Feedback.tsx'
import { TextField } from '../../components/forms/Fields.tsx'
import { HomeLink } from '../../components/navigation/HomeLink.tsx'
import { Button, ButtonLink } from '../../components/ui/Button.tsx'
import { Card } from '../../components/ui/Card.tsx'
import { PageHeading } from '../../components/ui/PageHeading.tsx'
import { routes } from '../../config/routes.ts'

export default function AdminLoginPage() {
  return (
    <div className="admin-access">
      <title>Acceso administrativo | BRZ CUP</title>
      <PageHeading
        title="Acceso administrativo"
        description="Entrada reservada al equipo organizador de BRZ CUP."
      />
      <Card className="form-panel" aria-labelledby="acceso-titulo">
        <div className="tool-panel-header">
          <div className="icon-tile">
            <LockKeyhole aria-hidden="true" size={23} />
          </div>
          <h2 id="acceso-titulo">Iniciar sesión</h2>
        </div>
        <Alert tone="warning" title="Acceso por habilitar">
          La autenticación del organizador se habilitará en la Fase 04.
        </Alert>
        <div className="form-stack">
          <TextField
            disabled
            label="Correo del organizador"
            type="email"
            autoComplete="username"
          />
          <TextField
            disabled
            label="Contraseña"
            type="password"
            autoComplete="current-password"
          />
        </div>
        <div className="actions">
          <Button variant="primary" disabled>
            Iniciar sesión
          </Button>
          <ButtonLink to={routes.admin}>
            Ver diseño del panel <ArrowUpRight aria-hidden="true" size={17} />
          </ButtonLink>
        </div>
      </Card>
      <HomeLink />
    </div>
  )
}
