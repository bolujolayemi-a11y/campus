import { useMemo } from 'react'
import { useTenant } from './useTenant'
import { useNotificationStore } from '../store/notificationStore'

/**
 * Custom hook for notification management
 * Filters notifications by tenant, tracks read state, and provides actions
 */
export function useNotifications() {
  const { notifications } = useTenant()
  const readIds = useNotificationStore((s) => s.readIds)
  const markRead = useNotificationStore((s) => s.markRead)
  const markAllRead = useNotificationStore((s) => s.markAllRead)
  const isRead = useNotificationStore((s) => s.isRead)

  const items = useMemo(
    () =>
      notifications.map((n) => ({
        ...n,
        read: Boolean(readIds[n.id]),
      })),
    [notifications, readIds],
  )

  const unreadCount = items.filter((n) => !n.read).length

  return { items, unreadCount, markRead, markAllRead, isRead }
}
