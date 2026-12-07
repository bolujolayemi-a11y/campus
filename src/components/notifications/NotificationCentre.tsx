import { useNotifications } from '../../hooks/useNotifications'
import { Button } from '../ui/Button'
import { EmptyState } from '../ui/EmptyState'
import { NotificationItem } from './NotificationItem'
import './NotificationCentre.css'

export function NotificationCentre() {
  const { items, unreadCount, markRead, markAllRead } = useNotifications()

  if (items.length === 0) {
    return (
      <EmptyState title="Inbox clear">
        No notifications for your role on this campus.
      </EmptyState>
    )
  }

  return (
    <div className="notif-centre stack">
      <div className="row">
        <p className="muted">{unreadCount} unread</p>
        <Button
          variant="secondary"
          onClick={() => markAllRead(items.map((i) => i.id))}
          disabled={unreadCount === 0}
        >
          Mark all read
        </Button>
      </div>
      <ul className="list-plain notif-centre__list">
        {items.map((item) => (
          <NotificationItem key={item.id} item={item} onMarkRead={markRead} />
        ))}
      </ul>
    </div>
  )
}
