import { Outlet } from 'react-router'
import { PageShell } from './PageShell.tsx'

export function AdminLayout() {
  return (
    <PageShell>
      <Outlet />
    </PageShell>
  )
}
