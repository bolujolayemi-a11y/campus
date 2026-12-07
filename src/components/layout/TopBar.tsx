import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useNotifications } from '../../hooks/useNotifications'
import { useTenant } from '../../hooks/useTenant'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import './TopBar.css'

export function TopBar() {
  const { tenant } = useTenant()
  const { user, logout } = useAuth()
  const { unreadCount } = useNotifications()
  const navigate = useNavigate()

  function signOut() {
    logout()
    navigate('/login')
  }

  return (
    <header className="topbar">
      <div className="topbar__brand">
        <img src={tenant.theme.logo} alt="" width={36} height={36} />
        <div>
          <p className="topbar__name display">{tenant.shortName}</p>
          <p className="topbar__tag muted">{tenant.tagline}</p>
        </div>
      </div>

      <div className="topbar__actions">
        <Link
          className="topbar__notif"
          to={`/t/${tenant.id}/notifications`}
          aria-label={`Notifications${unreadCount > 0 ? `, ${unreadCount} unread` : ''}`}
        >
          <span className="topbar__notif-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </span>
          <span className="topbar__notif-text">Notifications</span>
          {unreadCount > 0 ? <Badge>{unreadCount}</Badge> : null}
        </Link>
        {user ? (
          <div className="topbar__user">
            <span className="topbar__avatar" aria-hidden="true">
              {user.name
                .split(' ')
                .map((part) => part[0])
                .join('')
                .slice(0, 2)}
            </span>
            <span className="topbar__user-copy">
              <strong>{user.name}</strong>
              <span>{user.role}</span>
            </span>
          </div>
        ) : null}
        <Button variant="ghost" onClick={signOut}>
          Sign out
        </Button>
      </div>
    </header>
  )
}
