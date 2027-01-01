import { RefreshCw } from 'lucide-react'
import { useApiAvailability } from '../../hooks/useApiAvailability.ts'
import { Button } from '../ui/Button.tsx'

const messages = {
  checking: 'Comprobando la API…',
  available: 'API disponible',
  unavailable: 'API no disponible. Vuelve a comprobar la conexión.',
}

export function ApiAvailability() {
  const { status, retry } = useApiAvailability()

  return (
    <div className="api-status" data-api-state={status}>
      <p role="status">
        <span className="api-status__dot" aria-hidden="true" />
        {messages[status]}
      </p>
      <Button
        variant="ghost"
        className="icon-button"
        aria-label="Comprobar API"
        aria-disabled={status === 'checking'}
        onClick={retry}
      >
        <RefreshCw size={16} aria-hidden="true" />
      </Button>
    </div>
  )
}
