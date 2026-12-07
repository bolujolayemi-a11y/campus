import { createContext } from 'react'
import type { Course, CampusService, Notification, Tenant } from '../types'

/**
 * Tenant context value interface
 * Provides tenant-specific data: tenant info, courses, services, and notifications
 */
export interface TenantContextValue {
  tenant: Tenant
  courses: Course[]
  services: CampusService[]
  notifications: Notification[]
}

export const TenantContext = createContext<TenantContextValue | null>(null)
