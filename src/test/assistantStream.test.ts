import { createServer, request } from 'node:http'
import express from 'express'
import { describe, expect, it } from 'vitest'
import { createAssistantStreamHandler } from '../../server/assistantStream'

describe('assistant stream endpoint', () => {
  it('finishes a stream after the request body has closed', async () => {
    const app = express()
    app.use(express.json())
    app.post(
      '/api/assistant/stream',
      createAssistantStreamHandler(async function* (tenantId, query) {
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
      }),
    )

    const server = createServer(app)
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
    const address = server.address()
    if (!address || typeof address === 'string') {
      server.close()
      throw new Error('Expected the test server to listen on a TCP port')
    }

    try {
      const { statusCode, body } = await new Promise<{
        statusCode: number | undefined
        body: string
      }>((resolve, reject) => {
        const clientRequest = request(
          {
            hostname: '127.0.0.1',
            port: address.port,
            path: '/api/assistant/stream',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            timeout: 2000,
          },
          (response) => {
            let responseBody = ''
            response.setEncoding('utf8')
            response.on('data', (chunk: string) => {
              responseBody += chunk
            })
            response.on('end', () => {
              resolve({ statusCode: response.statusCode, body: responseBody })
            })
          },
        )
        clientRequest.on('timeout', () => {
          clientRequest.destroy(new Error('Assistant stream timed out'))
        })
        clientRequest.on('error', reject)
        clientRequest.end(
          JSON.stringify({ tenantId: 'northbridge', query: 'study room' }),
        )
      })

      expect(statusCode).toBe(200)
      expect(body).toContain('"type":"start"')
      expect(body).toContain('"type":"done"')
      expect(body).toContain('"serviceName":"River Hall Library"')
    } finally {
      await new Promise<void>((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()))
      })
    }
  })
})
