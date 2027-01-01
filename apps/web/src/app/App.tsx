import { BrowserRouter, Route, Routes } from 'react-router'
import { AppErrorBoundary } from '../components/feedback/AppErrorBoundary.tsx'
import { routes } from '../config/routes.ts'
import { AdminLayout } from '../layouts/AdminLayout.tsx'
import { PublicLayout } from '../layouts/PublicLayout.tsx'
import { AdminPage } from '../pages/admin/AdminPage.tsx'
import { HomePage } from '../pages/public/HomePage.tsx'
import { NotFoundPage } from '../pages/public/NotFoundPage.tsx'

export function App() {
  return (
    <AppErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path={routes.home} element={<HomePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route path={routes.admin} element={<AdminLayout />}>
            <Route index element={<AdminPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppErrorBoundary>
  )
}
