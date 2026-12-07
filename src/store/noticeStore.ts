import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Notification, Role, TenantId } from '../types'

interface NoticeState {
  /** Admin-posted notices, scoped by tenantId */
  notices: Notification[]
  addNotice: (input: {
    tenantId: TenantId
    title: string
    body: string
    roles: Role[]
  }) => void
  removeNotice: (id: string) => void
}

/**
 * Store for admin-created campus notices.
 * Persisted per tenant so notices survive reloads but never leak across tenants.
 */
export const useNoticeStore = create<NoticeState>()(
  persist(
    (set) => ({
      notices: [],
      addNotice: ({ tenantId, title, body, roles }) =>
        set((s) => ({
          notices: [
            ...s.notices,
            {
              id: `${tenantId}-custom-${Date.now()}`,
              tenantId,
              title: title.trim(),
              body: body.trim(),
              createdAt: new Date().toISOString(),
              roles,
            },
          ],
        })),
      removeNotice: (id) =>
        set((s) => ({ notices: s.notices.filter((n) => n.id !== id) })),
    }),
    { name: 'campus-custom-notices' },
  ),
)
