import { getUserById } from '../data/users'
import type { User } from '../types'

/**
 * Authenticate a user by their ID
 * Returns the user object if found, null otherwise
 */
export function authenticateByUserId(userId: string): User | null {
  return getUserById(userId) ?? null
}

/**
 * Check if a user belongs to a specific tenant
 * Used for tenant isolation enforcement
 */
export function isSameTenant(user: User, tenantId: string): boolean {
  return user.tenantId === tenantId
}
