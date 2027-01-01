import { useApiAvailability } from '../../hooks/useApiAvailability.ts'

const messages = {
  checking: 'Comprobando la API…',
  available: 'API disponible',
  unavailable: 'API no disponible. Vuelve a comprobar la conexión.',
}

export function ApiAvailability() {
  const { status, retry } = useApiAvailability()

  return (
    <div className="api-status">
      <p role="status">{messages[status]}</p>
      <button
        className="control"
        type="button"
        aria-disabled={status === 'checking'}
        onClick={retry}
      >
        Comprobar API
      </button>
    </div>
  )
}
