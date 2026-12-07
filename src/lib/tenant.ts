import { getTenant } from '../data/tenants'
import type { Tenant, TenantTheme } from '../types'

/**
 * Apply tenant-specific theme via CSS variables
 * Sets colors and fonts on the document root
 */
export function applyTenantTheme(theme: TenantTheme): void {
  const root = document.documentElement
  root.style.setProperty('--color-primary', theme.primary)
  root.style.setProperty('--color-primary-dark', theme.primaryDark)
  root.style.setProperty('--color-accent', theme.accent)
  root.style.setProperty('--color-surface', theme.surface)
  root.style.setProperty('--color-surface-alt', theme.surfaceAlt)
  root.style.setProperty('--color-text', theme.text)
  root.style.setProperty('--color-text-muted', theme.textMuted)
  root.style.setProperty('--font-display', theme.fontDisplay)
  root.style.setProperty('--font-body', theme.fontBody)
}

/**
 * Clear tenant-specific CSS variables
 * Called when leaving a tenant's context
 */
export function clearTenantTheme(): void {
  const props = [
    '--color-primary',
    '--color-primary-dark',
    '--color-accent',
    '--color-surface',
    '--color-surface-alt',
    '--color-text',
    '--color-text-muted',
    '--font-display',
    '--font-body',
  ]
  const root = document.documentElement
  props.forEach((p) => root.style.removeProperty(p))
}

/**
 * Resolve a tenant by ID
 * Returns null if tenant doesn't exist
 */
export function resolveTenant(tenantId: string): Tenant | null {
  return getTenant(tenantId) ?? null
}
