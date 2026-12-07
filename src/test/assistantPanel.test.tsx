import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { TenantContext } from '../context/TenantContext'
import { getServicesByTenant } from '../data/services'
import { tenants } from '../data/tenants'
import { AssistantPanel } from '../components/assistant/AssistantPanel'

/**
 * Builds a mock streaming response body that emits Server-Sent Events.
 */
function sseStream(events: Array<{ type: string; [key: string]: unknown }>) {
  const encoder = new TextEncoder()
  return new ReadableStream({
    start(controller) {
      let i = 0
      function pump() {
        if (i >= events.length) {
          controller.close()
          return
        }
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(events[i])}\n\n`))
        i += 1
        setTimeout(pump, 15)
      }
      pump()
    },
  })
}

function renderAssistant() {
  const tenant = tenants[0]
  if (!tenant) throw new Error('Expected a seeded tenant')

  function CurrentPath() {
    const location = useLocation()
    return <output data-testid="current-path">{location.pathname}</output>
  }

  return render(
    <MemoryRouter initialEntries={[`/t/${tenant.id}/assistant`]}>
      <TenantContext.Provider
        value={{
          tenant,
          courses: [],
          services: getServicesByTenant(tenant.id),
          notifications: [],
        }}
      >
        <AssistantPanel />
        <CurrentPath />
      </TenantContext.Provider>
    </MemoryRouter>,
  )
}

describe('assistant panel', () => {
  it('gets a suggestion, keeps edits, and navigates only after accepting', async () => {
    const service = getServicesByTenant('northbridge').find((item) =>
      item.keywords.includes('room'),
    )
    if (!service) throw new Error('Expected a seeded study-room service')

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      body: sseStream([
        { type: 'delta', content: 'The River Hall Library can help you book a study room.\n' },
        {
          type: 'done',
          draft: {
            serviceId: service.id,
            serviceName: service.name,
            reason: 'A study room is available here.',
            path: service.path,
          },
          source: 'groq',
        },
      ]),
    })
    vi.stubGlobal('fetch', fetchMock)

    renderAssistant()

    fireEvent.click(screen.getByRole('button', { name: 'Book a study room' }))
    fireEvent.click(screen.getByRole('button', { name: /find a resource/i }))

    await screen.findByRole('heading', { name: 'Here’s a match' })
    expect(screen.getByText('You').parentElement).toHaveTextContent(
      'Book a study room',
    )
    expect(screen.queryByLabelText('Path')).not.toBeInTheDocument()
    expect(
      screen.getByText(
        'The River Hall Library can help you book a study room.',
      ),
    ).toBeInTheDocument()
    expect(screen.queryByText(/serviceId/)).not.toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/assistant/stream',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          tenantId: 'northbridge',
          query: 'Book a study room',
        }),
      }),
    )
    expect(screen.getByTestId('current-path')).toHaveTextContent(
      '/t/northbridge/assistant',
    )

    fireEvent.change(screen.getByLabelText('Why this fits'), {
      target: { value: 'Edited to include booking details.' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Accept & go' }))

    expect(screen.getByTestId('current-path')).toHaveTextContent(
      `/t/northbridge${service.path}`,
    )
    const acceptedMessage = screen.getByText(/Accepted:/)
    expect(acceptedMessage).toHaveTextContent(`Accepted: ${service.name}`)
    expect(acceptedMessage).not.toHaveTextContent(service.path)
    expect(screen.getByLabelText('Why this fits')).toHaveValue(
      'Edited to include booking details.',
    )
  })

  it('shows a clear error when the assistant API is unavailable', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new Error('Network unavailable')),
    )

    renderAssistant()
    fireEvent.change(screen.getByLabelText('What are you looking for?'), {
      target: { value: 'I need help with my account' },
    })
    fireEvent.click(screen.getByRole('button', { name: /find a resource/i }))

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Could not reach the assistant. Is the API server running?',
      )
    })
  })
})
