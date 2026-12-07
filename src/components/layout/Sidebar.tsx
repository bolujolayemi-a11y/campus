import { NavLink } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useTenant } from '../../hooks/useTenant'
import { dashboardPath, hasPermission } from '../../lib/permissions'
import './Sidebar.css'

export function Sidebar() {
  const { tenant } = useTenant()
  const { user } = useAuth()
  if (!user) return null

  const base = `/t/${tenant.id}`
  const links = [
    { to: dashboardPath(tenant.id, user.role), label: 'Dashboard' },
    { to: `${base}/courses`, label: 'Courses' },
  ]

  if (hasPermission(user.role, 'gradebook:view')) {
    links.push({ to: `${base}/gradebook`, label: 'Gradebook' })
  }
  if (hasPermission(user.role, 'roster:admin')) {
    links.push({ to: `${base}/admin/roster`, label: 'Roster' })
  }
  if (hasPermission(user.role, 'tenant:overview')) {
    links.push({ to: `${base}/admin/settings`, label: 'Settings' })
  }
  if (hasPermission(user.role, 'notices:manage')) {
    links.push({ to: `${base}/admin/notices`, label: 'Notices' })
  }
  links.push(
    { to: `${base}/notifications`, label: 'Notifications' },
    { to: `${base}/assistant`, label: 'AI Assistant' },
  )

  return (
    <nav className="sidebar" aria-label="Campus">
      <p className="sidebar__eyebrow">Workspace</p>
      <ul className="list-plain">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                `sidebar__link${isActive ? ' is-active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="sidebar__footer">
        <span className="sidebar__footer-mark" aria-hidden="true">✦</span>
        <div>
          <strong>{tenant.shortName}</strong>
          <span>Campus space</span>
        </div>
      </div>
    </nav>
  )
}
