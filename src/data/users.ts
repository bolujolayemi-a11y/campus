import type { User } from '../types'

/**
 * Seed user data for demo purposes
 * Users are organized by tenant and role for testing isolation and permissions.
 * The list is mutable so new accounts created through signup can be added at runtime.
 */
export let users: User[] = [
  {
    id: 'nb-student-1',
    tenantId: 'northbridge',
    name: 'Lelia Jonas',
    email: 'lelia.jonas@northbridge.edu',
    role: 'student',
  },
  {
    id: 'nb-instructor-1',
    tenantId: 'northbridge',
    name: 'Dr. Elias Grant',
    email: 'elias.grant@northbridge.edu',
    role: 'instructor',
  },
  {
    id: 'nb-admin-1',
    tenantId: 'northbridge',
    name: 'Priya Nair',
    email: 'priya.nair@northbridge.edu',
    role: 'admin',
  },
  {
    id: 'hb-student-1',
    tenantId: 'harbor',
    name: 'Jordan Lee',
    email: 'jordan.lee@harbortech.edu',
    role: 'student',
  },
  {
    id: 'hb-instructor-1',
    tenantId: 'harbor',
    name: 'Sam Rivera',
    email: 'sam.rivera@harbortech.edu',
    role: 'instructor',
  },
  {
    id: 'hb-admin-1',
    tenantId: 'harbor',
    name: 'Casey Brooks',
    email: 'casey.brooks@harbortech.edu',
    role: 'admin',
  },
]

export function getUsersByTenant(tenantId: string): User[] {
  return users.filter((u) => u.tenantId === tenantId)
}

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id)
}

export function getUserByEmail(email: string): User | undefined {
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase())
}

/**
 * Create a new demo account.
 * Throws if the email is already taken.
 */
export function createUser(input: {
  tenantId: 'northbridge' | 'harbor'
  name: string
  email: string
  role: 'student' | 'instructor' | 'admin'
}): User {
  const existing = getUserByEmail(input.email)
  if (existing) {
    throw new Error('An account with this email already exists.')
  }
  const id = `${input.tenantId}-${input.role}-${Date.now()}`
  const user: User = {
    id,
    tenantId: input.tenantId,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    role: input.role,
  }
  users.push(user)
  return user
}
