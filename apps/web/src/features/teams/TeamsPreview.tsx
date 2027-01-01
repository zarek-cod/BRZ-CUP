import { useState } from 'react'
import { EmptyState } from '../../components/feedback/Feedback.tsx'
import { SelectField, TextField } from '../../components/forms/Fields.tsx'
import { Button } from '../../components/ui/Button.tsx'
import { Card } from '../../components/ui/Card.tsx'
import { DataTable } from '../../components/ui/DataTable.tsx'

export function TeamsPreview() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const filtering = Boolean(query.trim()) || status !== 'all'

  return (
    <Card
      id="equipos"
      tabIndex={-1}
      className="admin-panel"
      aria-labelledby="equipos-titulo"
    >
      <div>
        <h2 id="equipos-titulo">Equipos</h2>
        <p>Las inscripciones aparecerán aquí cuando se habilite el registro.</p>
      </div>
      <div className="team-filters">
        <TextField
          label="Buscar equipo"
          type="search"
          value={query}
          placeholder="Nombre o TAG"
          onChange={(event) => setQuery(event.target.value)}
        />
        <SelectField
          label="Estado"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="all">Todos los estados</option>
          <option value="pending">Pendiente</option>
          <option value="approved">Aprobado</option>
          <option value="rejected">Rechazado</option>
        </SelectField>
        <Button
          onClick={() => {
            setQuery('')
            setStatus('all')
          }}
          disabled={!filtering}
        >
          Limpiar filtros
        </Button>
      </div>
      <DataTable
        caption="Equipos inscritos"
        columns={['Equipo', 'Plantilla', 'Estado']}
        empty={
          <EmptyState
            title={filtering ? 'Sin coincidencias' : 'Aún no hay equipos'}
          >
            {filtering
              ? 'Cambia o limpia los filtros para volver a la vista general.'
              : 'La vista previa carece de registros de equipos.'}
          </EmptyState>
        }
      />
    </Card>
  )
}
