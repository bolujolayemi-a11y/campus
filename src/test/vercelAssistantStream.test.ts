import { describe, expect, it } from 'vitest'
import { createAssistantStreamFunction } from '../../api/assistant/stream'

describe('Vercel assistant stream function', () => {
  it('streams suggestion events for a valid POST request', async () => {
    const handler = createAssistantStreamFunction(async function* (
      tenantId,
      query,
    ) {
      expect(tenantId).toBe('northbridge')
      expect(query).toBe('study room')
      yield { type: 'start' }
      yield {
        type: 'done',
        draft: {
          serviceId: 'nb-svc-library',
          serviceName: 'River Hall Library',
          reason: 'Book a study room.',
          path: '/services/library',
        },
        source: 'fallback',
      }
    })

    const response = await handler(
      new Request('https://campus.example/api/assistant/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenantId: 'northbridge',
          query: ' study room ',
        }),
      }),
    )
    const body = await response.text()

    expect(response.status).toBe(200)
    expect(response.headers.get('Content-Type')).toBe('text/event-stream')
    expect(body).toContain('"type":"start"')
    expect(body).toContain('"type":"done"')
    expect(body).toContain('"serviceName":"River Hall Library"')
  })

  it('rejects unsupported methods and invalid request bodies', async () => {
    const handler = createAssistantStreamFunction()
    const getResponse = await handler(
      new Request('https://campus.example/api/assistant/stream'),
    )
    const invalidResponse = await handler(
      new Request('https://campus.example/api/assistant/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tenantId: 'northbridge', query: ' ' }),
      }),
    )

    expect(getResponse.status).toBe(405)
    expect(getResponse.headers.get('Allow')).toBe('POST')
    expect(invalidResponse.status).toBe(400)
  })
})
