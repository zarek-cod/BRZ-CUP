import { Component, type ReactNode } from 'react'
import { PageShell } from '../../layouts/PageShell.tsx'
import { Button } from '../ui/Button.tsx'
import { PageHeading } from '../ui/PageHeading.tsx'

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
          <div className="container page-section">
            <PageHeading
              title="No se pudo abrir la página"
              description="Recarga BRZ CUP para volver a intentarlo."
            />
            <Button onClick={() => window.location.reload()}>
              Recargar página
            </Button>
          </div>
        </PageShell>
      )
    }
    return this.props.children
  }
}
