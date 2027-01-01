import { Outlet } from 'react-router'
import { PageShell } from './PageShell.tsx'

export function PublicLayout() {
  return (
    <PageShell>
      <Outlet />
    </PageShell>
  )
}
