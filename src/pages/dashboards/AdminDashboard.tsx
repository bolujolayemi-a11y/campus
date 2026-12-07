import { Link } from 'react-router-dom'
import { getUsersByTenant } from '../../data/users'
import { useTenant } from '../../hooks/useTenant'

export function AdminDashboard() {
  const { tenant, courses, services, notifications } = useTenant()
  const roster = getUsersByTenant(tenant.id)
  const base = `/t/${tenant.id}`

  return (
    <div className="dashboard stack">
      <header className="section-head">
        <p className="dashboard__eyebrow">Campus administration</p>
        <h1>{tenant.shortName} overview</h1>
        <p>A quick snapshot of the workspace and its approved resources.</p>
      </header>
      <div className="admin-grid">
        <section className="panel">
          <h2>{roster.length}</h2>
          <p className="muted">Sample users</p>
        </section>
        <section className="panel">
          <h2>{courses.length}</h2>
          <p className="muted">Courses</p>
        </section>
        <section className="panel">
          <h2>{services.length}</h2>
          <p className="muted">Approved services</p>
        </section>
        <section className="panel">
          <h2>{notifications.length}</h2>
          <p className="muted">Role-visible notices</p>
        </section>
      </div>

      <section className="panel">
        <h2>Administration</h2>
        <div className="admin-actions">
          <Link className="admin-actions__link" to={`${base}/admin/roster`}>
            <span>Manage roster</span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link className="admin-actions__link" to={`${base}/admin/notices`}>
            <span>Post a notice</span>
            <span aria-hidden="true">→</span>
          </Link>
          <Link className="admin-actions__link" to={`${base}/admin/settings`}>
            <span>Tenant settings</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
