import { Navigate, Route, Routes } from 'react-router-dom'
import { RequireAuth } from '../components/auth/RequireAuth'
import { RequireRole } from '../components/auth/RequireRole'
import { AppShell } from '../components/layout/AppShell'
import { TenantProvider } from '../context/TenantProvider'
import { useAuth } from '../hooks/useAuth'
import { dashboardPath } from '../lib/permissions'
import { LandingPage } from '../pages/LandingPage'
import { LoginPage } from '../pages/LoginPage'
import { UnauthorizedPage } from '../pages/UnauthorizedPage'
import { StudentDashboard } from '../pages/dashboards/StudentDashboard'
import { InstructorDashboard } from '../pages/dashboards/InstructorDashboard'
import { AdminDashboard } from '../pages/dashboards/AdminDashboard'
import { CoursesPage } from '../pages/courses/CoursesPage'
import { CoursePage } from '../pages/courses/CoursePage'
import { NotificationsPage } from '../pages/notifications/NotificationsPage'
import { AssistantPage } from '../pages/assistant/AssistantPage'
import { GradebookPage } from '../pages/GradebookPage'
import { RosterPage } from '../pages/admin/RosterPage'
import { SettingsPage } from '../pages/admin/SettingsPage'
import { NoticesPage } from '../pages/admin/NoticesPage'
import { ServicePage } from '../pages/ServicePage'
import { SignupPage } from '../pages/SignupPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      <Route
        path="/t/:tenantId"
        element={
          <RequireAuth>
            <TenantProvider>
              <AppShell />
            </TenantProvider>
          </RequireAuth>
        }
      >
        <Route index element={<TenantHome />} />
        <Route
          path="dashboard/student"
          element={
            <RequireRole roles={['student']}>
              <StudentDashboard />
            </RequireRole>
          }
        />
        <Route
          path="dashboard/instructor"
          element={
            <RequireRole roles={['instructor']}>
              <InstructorDashboard />
            </RequireRole>
          }
        />
        <Route
          path="dashboard/admin"
          element={
            <RequireRole roles={['admin']}>
              <AdminDashboard />
            </RequireRole>
          }
        />
        <Route path="courses" element={<CoursesPage />} />
        <Route path="courses/:courseId" element={<CoursePage />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="assistant" element={<AssistantPage />} />
        <Route
          path="gradebook"
          element={
            <RequireRole roles={['instructor', 'admin']}>
              <GradebookPage />
            </RequireRole>
          }
        />
        <Route
          path="admin/roster"
          element={
            <RequireRole roles={['admin']}>
              <RosterPage />
            </RequireRole>
          }
        />
        <Route
          path="admin/settings"
          element={
            <RequireRole roles={['admin']}>
              <SettingsPage />
            </RequireRole>
          }
        />
        <Route
          path="admin/notices"
          element={
            <RequireRole roles={['admin']}>
              <NoticesPage />
            </RequireRole>
          }
        />
        <Route path="services/*" element={<ServicePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function TenantHome() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <Navigate to={dashboardPath(user.tenantId, user.role)} replace />
}
