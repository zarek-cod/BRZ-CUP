import { Component, type ReactNode } from 'react'
import { PageShell } from '../../layouts/PageShell.tsx'

export class AppErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  override render() {
    if (this.state.failed) {
      return (
        <PageShell>
          <h1>No se pudo abrir la página</h1>
          <button
            className="control"
            type="button"
            onClick={() => window.location.reload()}
          >
            Recargar página
          </button>
        </PageShell>
      )
    }
    return this.props.children
  }
}
