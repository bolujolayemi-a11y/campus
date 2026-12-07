import { useContext } from 'react'
import { TenantContext } from '../context/TenantContext'

/**
 * Custom hook to access tenant context
 * Must be used within TenantProvider
 * @throws Error if used outside TenantProvider
 */
export function useTenant() {
  const ctx = useContext(TenantContext)
  if (!ctx) {
    throw new Error('useTenant must be used within TenantProvider')
  }
  return ctx
}
