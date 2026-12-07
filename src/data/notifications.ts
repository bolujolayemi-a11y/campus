import type { Notification } from '../types'

/**
 * Seed notification data for demo purposes
 * Notifications are tenant and role-scoped for testing access control
 */
export const notifications: Notification[] = [
  {
    id: 'nb-n1',
    tenantId: 'northbridge',
    title: 'Library extended hours',
    body: 'River Hall Library stays open until 11pm during midterms week.',
    createdAt: '2026-11-18T09:00:00Z',
    roles: ['student', 'instructor', 'admin'],
  },
  {
    id: 'nb-n2',
    tenantId: 'northbridge',
    title: 'Gradebook reminder',
    body: 'CS 101 module 2 submissions close Friday at 5pm.',
    createdAt: '2026-11-19T14:30:00Z',
    roles: ['instructor', 'admin'],
  },
  {
    id: 'nb-n3',
    tenantId: 'northbridge',
    title: 'Career fair signup',
    body: 'Northbridge Career Bridge opens registration for the spring fair.',
    createdAt: '2026-11-17T11:00:00Z',
    roles: ['student'],
  },
  {
    id: 'hb-n1',
    tenantId: 'harbor',
    title: 'Dockside lab access',
    body: 'Bay Lab badge readers update overnight — re-scan your ID tomorrow.',
    createdAt: '2026-11-18T08:00:00Z',
    roles: ['student', 'instructor', 'admin'],
  },
  {
    id: 'hb-n2',
    tenantId: 'harbor',
    title: 'Industry mentor hours',
    body: 'Harbor Connect mentors available Tue/Thu in Building C.',
    createdAt: '2026-11-19T10:15:00Z',
    roles: ['student'],
  },
  {
    id: 'hb-n3',
    tenantId: 'harbor',
    title: 'Roster sync complete',
    body: 'WEB 110 enrollment list refreshed from the registrar feed.',
    createdAt: '2026-11-16T16:00:00Z',
    roles: ['instructor', 'admin'],
  },
]

export function getNotificationsFor(tenantId: string, role: string): Notification[] {
  return notifications.filter(
    (n) => n.tenantId === tenantId && n.roles.includes(role as Notification['roles'][number]),
  )
}
