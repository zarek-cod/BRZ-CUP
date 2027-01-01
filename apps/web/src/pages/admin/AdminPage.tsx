import { CircleCheck, Clock3, UsersRound } from 'lucide-react'
import { HomeLink } from '../../components/navigation/HomeLink.tsx'
import { Alert } from '../../components/feedback/Feedback.tsx'
import { Card } from '../../components/ui/Card.tsx'
import { PageHeading } from '../../components/ui/PageHeading.tsx'
import { AppearanceSettings } from '../../features/settings/AppearanceSettings.tsx'
import { TeamsPreview } from '../../features/teams/TeamsPreview.tsx'

const stats = [
  { title: 'Equipos inscritos', icon: UsersRound },
  { title: 'Pendientes', icon: Clock3 },
  { title: 'Aprobados', icon: CircleCheck },
]

export default function AdminPage() {
  return (
    <div className="admin-dashboard">
      <title>Administración | BRZ CUP</title>
      <PageHeading
        title="Administración"
        description="Área de trabajo del organizador de BRZ CUP."
      />
      <Alert title="Vista previa del panel" tone="info">
        Las estadísticas y operaciones del torneo estarán disponibles en fases
        posteriores.
      </Alert>
      <div className="stats-grid">
        {stats.map(({ title, icon: Icon }) => (
          <Card className="stat-card" key={title} aria-label={title}>
            <Icon aria-hidden="true" size={22} />
            <h2>{title}</h2>
            <p>
              <span aria-hidden="true">—</span>
              <small>Sin datos</small>
            </p>
          </Card>
        ))}
      </div>
      <TeamsPreview />
      <AppearanceSettings />
      <HomeLink />
    </div>
  )
}
