import type { Role } from '../types'

/**
 * Permission definitions for role-based access control
 * Format: resource:action
 */
export type Permission =
  | 'dashboard:view'
  | 'courses:view'
  | 'courses:manage'
  | 'gradebook:view'
  | 'roster:admin'
  | 'notifications:view'
  | 'assistant:use'
  | 'tenant:overview'
  | 'notices:manage'

/**
 * Permission matrix mapping roles to their allowed permissions
 */
const rolePermissions: Record<Role, Permission[]> = {
  student: [
    'dashboard:view',
    'courses:view',
    'notifications:view',
    'assistant:use',
  ],
  instructor: [
    'dashboard:view',
    'courses:view',
    'courses:manage',
    'gradebook:view',
    'notifications:view',
    'assistant:use',
  ],
  admin: [
    'dashboard:view',
    'courses:view',
    'courses:manage',
    'gradebook:view',
    'roster:admin',
    'notifications:view',
    'assistant:use',
    'tenant:overview',
    'notices:manage',
  ],
}

/**
 * Check if a role has a specific permission
 */
export function hasPermission(role: Role, permission: Permission): boolean {
  return rolePermissions[role].includes(permission)
}

/**
 * Check if a user's role is in the list of allowed roles
 * Used for route guards
 */
export function canAccessRoles(userRole: Role, allowed: Role[]): boolean {
  return allowed.includes(userRole)
}

/**
 * Generate the dashboard path for a given tenant and role
 */
export function dashboardPath(tenantId: string, role: Role): string {
  return `/t/${tenantId}/dashboard/${role}`
}
