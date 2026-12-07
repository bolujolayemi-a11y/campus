import { NotificationCentre } from '../../components/notifications/NotificationCentre'
import { useTenant } from '../../hooks/useTenant'

export function NotificationsPage() {
  const { tenant } = useTenant()

  return (
    <div className="stack">
      <header className="section-head">
        <h1>Notification centre</h1>
        <p>Filtered by {tenant.shortName} and your role.</p>
      </header>
      <NotificationCentre />
    </div>
  )
}
