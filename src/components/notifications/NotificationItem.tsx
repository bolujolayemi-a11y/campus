import type { Notification } from '../../types'
import { Button } from '../ui/Button'
import './NotificationItem.css'

export function NotificationItem({
  item,
  onMarkRead,
}: {
  item: Notification & { read?: boolean }
  onMarkRead: (id: string) => void
}) {
  return (
    <li className={`notif-item${item.read ? ' is-read' : ''}`}>
      <div>
        <h3>{item.title}</h3>
        <p>{item.body}</p>
        <time className="muted" dateTime={item.createdAt}>
          {new Date(item.createdAt).toLocaleString()}
        </time>
      </div>
      {!item.read ? (
        <Button variant="secondary" onClick={() => onMarkRead(item.id)}>
          Mark read
        </Button>
      ) : (
        <span className="muted">Read</span>
      )}
    </li>
  )
}
