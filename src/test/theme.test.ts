import { afterEach, describe, expect, it } from 'vitest'
import { tenants } from '../data/tenants'
import { applyTenantTheme, clearTenantTheme } from '../lib/tenant'

describe('tenant themes', () => {
  afterEach(() => {
    clearTenantTheme()
  })

  it('applies tenant colour tokens as CSS variables', () => {
    const northbridge = tenants.find((t) => t.id === 'northbridge')
    const harbor = tenants.find((t) => t.id === 'harbor')
    if (!northbridge || !harbor) throw new Error('Expected seeded tenants')

    applyTenantTheme(northbridge.theme)
    expect(document.documentElement.style.getPropertyValue('--color-primary')).toBe(
      northbridge.theme.primary,
    )
    expect(document.documentElement.style.getPropertyValue('--font-display')).toBe(
      northbridge.theme.fontDisplay,
    )

    applyTenantTheme(harbor.theme)
    expect(document.documentElement.style.getPropertyValue('--color-primary')).toBe(
      harbor.theme.primary,
    )
    expect(document.documentElement.style.getPropertyValue('--color-primary')).not.toBe(
      northbridge.theme.primary,
    )
  })

  it('clears tenant variables when leaving a campus', () => {
    const northbridge = tenants.find((t) => t.id === 'northbridge')
    if (!northbridge) throw new Error('Expected Northbridge tenant')

    applyTenantTheme(northbridge.theme)
    clearTenantTheme()
    expect(document.documentElement.style.getPropertyValue('--color-primary')).toBe('')
    expect(document.documentElement.style.getPropertyValue('--font-body')).toBe('')
  })
})
