import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { TenantContext } from '../context/TenantContext'
import { getCoursesByTenant } from '../data/courses'
import { getNotificationsFor } from '../data/notifications'
import { getServicesByTenant } from '../data/services'
import { tenants } from '../data/tenants'
import { users } from '../data/users'
import { StudentDashboard } from '../pages/dashboards/StudentDashboard'
import { useAuthStore } from '../store/authStore'
import { useNotificationStore } from '../store/notificationStore'

describe('student dashboard', () => {
  it('connects students to their courses, campus updates, services, and AI guide', () => {
    const tenant = tenants.find((item) => item.id === 'northbridge')
    const student = users.find((item) => item.id === 'nb-student-1')
    if (!tenant || !student) throw new Error('Expected the Northbridge student fixture')

    useAuthStore.setState({ user: student })
    useNotificationStore.setState({ readIds: {} })

    render(
      <MemoryRouter>
        <TenantContext.Provider
          value={{
            tenant,
            courses: getCoursesByTenant(tenant.id),
            services: getServicesByTenant(tenant.id),
            notifications: getNotificationsFor(tenant.id, student.role),
          }}
        >
          <StudentDashboard />
        </TenantContext.Provider>
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Welcome back, Amara.' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'My courses' })).toBeInTheDocument()
    expect(screen.getByText('Introduction to Computing')).toBeInTheDocument()
    expect(screen.getByText('Career fair signup')).toBeInTheDocument()
    expect(screen.getByText('River Hall Library')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Ask your Campus Guide/ })).toHaveAttribute(
      'href',
      '/t/northbridge/assistant',
    )
    expect(screen.getByRole('link', { name: /Introduction to Computing/ })).toHaveAttribute(
      'href',
      '/t/northbridge/courses/nb-cs101',
    )
  })
})
