import { Navigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { canAccessRoles, dashboardPath } from '../../lib/permissions'
import type { Role } from '../../types'

export function RequireRole({
  roles,
  children,
}: {
  roles: Role[]
  children: React.ReactNode
}) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (!canAccessRoles(user.role, roles)) {
    return <Navigate to={dashboardPath(user.tenantId, user.role)} replace />
  }

  return children
}
