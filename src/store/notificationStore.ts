import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * Notification state interface
 * Tracks read state of notifications to prevent cross-tenant bleed
 */
interface NotificationState {
  /** Map of notification id → read status */
  readIds: Record<string, boolean>
  markRead: (id: string) => void
  markAllRead: (ids: string[]) => void
  isRead: (id: string) => boolean
  clearForTenantSwitch: () => void
}

/**
 * Notification store using Zustand with persistence
 * Persists read state to localStorage under 'campus-notifications' key
 * Clears read state on tenant switch to maintain isolation
 */
export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      readIds: {},
      markRead: (id) =>
        set((s) => ({ readIds: { ...s.readIds, [id]: true } })),
      markAllRead: (ids) =>
        set((s) => {
          const next = { ...s.readIds }
          ids.forEach((id) => {
            next[id] = true
          })
          return { readIds: next }
        }),
      isRead: (id) => Boolean(get().readIds[id]),
      clearForTenantSwitch: () => set({ readIds: {} }),
    }),
    { name: 'campus-notifications' },
  ),
)
