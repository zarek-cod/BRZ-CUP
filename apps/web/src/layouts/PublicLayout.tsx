import { Outlet } from 'react-router'
import { PublicHeader } from '../components/navigation/PublicHeader.tsx'
import { RouteContent } from '../effects/transitions/RouteContent.tsx'
import { PageShell } from './PageShell.tsx'
import { PublicFooter } from './PublicFooter.tsx'

export function PublicLayout() {
  return (
    <PageShell header={<PublicHeader />} footer={<PublicFooter />}>
      <RouteContent>
        <Outlet />
      </RouteContent>
    </PageShell>
  )
}
