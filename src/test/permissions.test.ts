import { describe, expect, it } from 'vitest'
import { canAccessRoles, dashboardPath, hasPermission } from '../lib/permissions'

describe('permissions', () => {
  it('grants students course view but not roster admin', () => {
    expect(hasPermission('student', 'courses:view')).toBe(true)
    expect(hasPermission('student', 'roster:admin')).toBe(false)
  })

  it('allows instructors into gradebook roles', () => {
    expect(canAccessRoles('instructor', ['instructor', 'admin'])).toBe(true)
    expect(canAccessRoles('student', ['instructor', 'admin'])).toBe(false)
  })

  it('gives admins tenant overview and notice management', () => {
    expect(hasPermission('admin', 'tenant:overview')).toBe(true)
    expect(hasPermission('admin', 'notices:manage')).toBe(true)
    expect(hasPermission('instructor', 'tenant:overview')).toBe(false)
    expect(hasPermission('instructor', 'notices:manage')).toBe(false)
    expect(hasPermission('student', 'notices:manage')).toBe(false)
  })

  it('keeps admin-only permissions away from students and instructors', () => {
    expect(hasPermission('student', 'roster:admin')).toBe(false)
    expect(hasPermission('instructor', 'roster:admin')).toBe(false)
    expect(hasPermission('student', 'gradebook:view')).toBe(false)
    expect(hasPermission('instructor', 'gradebook:view')).toBe(true)
  })

  it('builds role-scoped dashboard paths', () => {
    expect(dashboardPath('northbridge', 'student')).toBe('/t/northbridge/dashboard/student')
    expect(dashboardPath('harbor', 'admin')).toBe('/t/harbor/dashboard/admin')
  })
})
