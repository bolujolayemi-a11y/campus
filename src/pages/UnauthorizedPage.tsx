import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { dashboardPath } from '../lib/permissions'

export function UnauthorizedPage() {
  const { user } = useAuth()

  return (
    <div className="page-center">
      <h1>Access blocked</h1>
      <p className="muted">
        That route belongs to another campus or role. Tenant state stays isolated.
      </p>
      {user ? (
        <Link to={dashboardPath(user.tenantId, user.role)}>Back to my dashboard</Link>
      ) : (
        <Link to="/login">Sign in</Link>
      )}
    </div>
  )
}
