import {
  useEffect,
  useMemo,
  type ReactNode,
} from 'react'
import { useParams } from 'react-router-dom'
import { TenantContext, type TenantContextValue } from './TenantContext'
import { getCoursesByTenant } from '../data/courses'
import { getNotificationsFor } from '../data/notifications'
import { getServicesByTenant } from '../data/services'
import { applyTenantTheme, clearTenantTheme, resolveTenant } from '../lib/tenant'
import { useAuthStore } from '../store/authStore'
import { useNoticeStore } from '../store/noticeStore'
import { useNotificationStore } from '../store/notificationStore'
import type { Notification } from '../types'

interface TenantProviderProps {
  children: ReactNode
}

/**
 * Tenant provider component
 * - Resolves tenant from URL params
 * - Applies tenant-specific theme via CSS variables
 * - Filters data by tenant and user role
 * - Clears notification read-state on tenant switch to prevent cross-tenant bleed
 */
export function TenantProvider({ children }: TenantProviderProps) {
  const { tenantId = '' } = useParams()
  const user = useAuthStore((s) => s.user)
  const customNotices = useNoticeStore((s) => s.notices)
  const clearNotifs = useNotificationStore((s) => s.clearForTenantSwitch)

  const tenant = resolveTenant(tenantId)

  const value = useMemo<TenantContextValue | null>(() => {
    if (!tenant) return null
    const role = user?.role ?? 'student'
    const staticNotices = getNotificationsFor(tenant.id, role)
    const tenantCustomNotices = customNotices.filter(
      (n) => n.tenantId === tenant.id && n.roles.includes(role as Notification['roles'][number]),
    )
    const notifications = [...staticNotices, ...tenantCustomNotices].sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
    )
    return {
      tenant,
      courses: getCoursesByTenant(tenant.id),
      services: getServicesByTenant(tenant.id),
      notifications,
    }
  }, [tenant, user?.role, customNotices])

  useEffect(() => {
    if (!tenant) {
      clearTenantTheme()
      return
    }
    applyTenantTheme(tenant.theme)
    return () => clearTenantTheme()
  }, [tenant])

  // Clear read-state when URL tenant changes to avoid cross-tenant bleed in UI
  useEffect(() => {
    clearNotifs()
  }, [tenantId, clearNotifs])

  if (!tenant || !value) {
    return (
      <div className="page-center">
        <h1>Unknown campus</h1>
        <p>No tenant matches “{tenantId}”.</p>
      </div>
    )
  }

  return (
    <TenantContext.Provider value={value}>{children}</TenantContext.Provider>
  )
}
