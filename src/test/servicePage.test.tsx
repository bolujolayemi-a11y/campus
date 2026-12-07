import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { TenantContext } from '../context/TenantContext'
import { services } from '../data/services'
import { serviceGuides } from '../data/serviceGuides'
import { tenants } from '../data/tenants'
import { ServicePage } from '../pages/ServicePage'

describe('service pages', () => {
  it.each(services)('renders useful guide content for $name', (service) => {
    const tenant = tenants.find((item) => item.id === service.tenantId)
    const guide = serviceGuides[service.id]
    if (!tenant || !guide) throw new Error(`Missing service guide for ${service.id}`)

    render(
      <MemoryRouter initialEntries={[`/t/${tenant.id}${service.path}`]}>
        <TenantContext.Provider
          value={{
            tenant,
            courses: [],
            services: services.filter((item) => item.tenantId === tenant.id),
            notifications: [],
          }}
        >
          <ServicePage />
        </TenantContext.Provider>
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: service.name })).toBeInTheDocument()
    expect(screen.getByText(guide.overview)).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Common requests' }),
    ).toBeInTheDocument()
    expect(screen.getByText(guide.firstStep.title)).toBeInTheDocument()
    expect(screen.getByText(/does not submit bookings/)).toBeInTheDocument()
  })

  it('does not expose another tenant’s service guide', () => {
    const tenant = tenants.find((item) => item.id === 'harbor')
    if (!tenant) throw new Error('Expected the Harbor tenant')

    render(
      <MemoryRouter initialEntries={['/t/harbor/services/library']}>
        <TenantContext.Provider
          value={{
            tenant,
            courses: [],
            services: services.filter((item) => item.tenantId === tenant.id),
            notifications: [],
          }}
        >
          <ServicePage />
        </TenantContext.Provider>
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: 'Service guide not found' }),
    ).toBeInTheDocument()
    expect(screen.queryByText(serviceGuides['nb-svc-library']?.overview)).toBeNull()
  })
})
