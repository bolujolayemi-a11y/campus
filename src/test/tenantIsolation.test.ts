import { describe, expect, it } from 'vitest'
import { getCoursesByTenant } from '../data/courses'
import { getNotificationsFor } from '../data/notifications'
import { getServicesByTenant } from '../data/services'
import { isSameTenant } from '../lib/auth'
import type { User } from '../types'

describe('tenant isolation', () => {
  it('never returns cross-tenant courses', () => {
    const north = getCoursesByTenant('northbridge')
    const harbor = getCoursesByTenant('harbor')
    expect(north.every((c) => c.tenantId === 'northbridge')).toBe(true)
    expect(harbor.every((c) => c.tenantId === 'harbor')).toBe(true)
    expect(north.some((c) => harbor.some((h) => h.id === c.id))).toBe(false)
  })

  it('scopes services and notifications per tenant', () => {
    const nbServices = getServicesByTenant('northbridge')
    const hbNotifs = getNotificationsFor('harbor', 'student')
    expect(nbServices.every((s) => s.tenantId === 'northbridge')).toBe(true)
    expect(hbNotifs.every((n) => n.tenantId === 'harbor')).toBe(true)
  })

  it('rejects users from a different tenant URL', () => {
    const user: User = {
      id: 'nb-student-1',
      tenantId: 'northbridge',
      name: 'Amara',
      email: 'a@n.edu',
      role: 'student',
    }
    expect(isSameTenant(user, 'northbridge')).toBe(true)
    expect(isSameTenant(user, 'harbor')).toBe(false)
  })
})
