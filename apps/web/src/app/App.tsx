import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { AppErrorBoundary } from '../components/feedback/AppErrorBoundary.tsx'
import { routes } from '../config/routes.ts'
import { VisualPreferences } from '../effects/VisualPreferences.tsx'
import { PublicLayout } from '../layouts/PublicLayout.tsx'
import { HomePage } from '../pages/public/HomePage.tsx'
import { PageSkeleton } from '../components/feedback/Feedback.tsx'

const RegistrationPage = lazy(
  () => import('../pages/public/RegistrationPage.tsx'),
)
const TrackingPage = lazy(() => import('../pages/public/TrackingPage.tsx'))
const RulesPage = lazy(() => import('../pages/public/RulesPage.tsx'))
const NotFoundPage = lazy(() => import('../pages/public/NotFoundPage.tsx'))
const AdminLayout = lazy(() => import('../layouts/AdminLayout.tsx'))
const AdminPage = lazy(() => import('../pages/admin/AdminPage.tsx'))
const AdminLoginPage = lazy(() => import('../pages/admin/AdminLoginPage.tsx'))

export function App() {
  return (
    <AppErrorBoundary>
      <VisualPreferences>
        <BrowserRouter>
          <Suspense fallback={<PageSkeleton />}>
            <Routes>
              <Route element={<PublicLayout />}>
                <Route path={routes.home} element={<HomePage />} />
                <Route
                  path={routes.registration}
                  element={<RegistrationPage />}
                />
                <Route path={routes.tracking} element={<TrackingPage />} />
                <Route path={routes.rules} element={<RulesPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
              <Route path={routes.admin} element={<AdminLayout />}>
                <Route index element={<AdminPage />} />
                <Route path="login" element={<AdminLoginPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </VisualPreferences>
    </AppErrorBoundary>
  )
}
