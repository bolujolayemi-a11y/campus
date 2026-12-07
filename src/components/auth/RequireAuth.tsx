import { Navigate, useLocation, useParams } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { isSameTenant } from '../../lib/auth'

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const { tenantId = '' } = useParams()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  if (!isSameTenant(user, tenantId)) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}
