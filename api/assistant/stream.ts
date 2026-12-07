import { streamSuggestService } from '../../server/groq.js'
import type { AssistantStreamEvent } from '../../src/types/index.js'

export function createAssistantStreamFunction(
  suggest: typeof streamSuggestService = streamSuggestService,
) {
  return async function handle(request: Request): Promise<Response> {
    if (request.method !== 'POST') {
      return Response.json(
        { error: 'Method not allowed' },
        { status: 405, headers: { Allow: 'POST' } },
      )
    }

    let payload: unknown
    try {
      payload = await request.json()
    } catch {
      return Response.json({ error: 'Invalid JSON body' }, { status: 400 })
    }

    if (typeof payload !== 'object' || payload === null) {
      return Response.json(
        { error: 'tenantId and query are required' },
        { status: 400 },
      )
    }

    const body = payload as { tenantId?: unknown; query?: unknown }
    if (
      typeof body.tenantId !== 'string' ||
      typeof body.query !== 'string' ||
      !body.tenantId.trim() ||
      !body.query.trim()
    ) {
      return Response.json(
        { error: 'tenantId and query are required' },
        { status: 400 },
      )
    }

    const tenantId = body.tenantId.trim()
    const query = body.query.trim()
    const encoder = new TextEncoder()
    let cancelled = false
    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          for await (const event of suggest(tenantId, query)) {
            if (cancelled) break
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`))
          }
          if (!cancelled) controller.close()
        } catch (error) {
          console.error('Assistant stream failed:', error)
          if (!cancelled) {
            const event: AssistantStreamEvent = {
              type: 'error',
              message: 'The assistant could not finish this request. Please try again.',
            }
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`))
            controller.close()
          }
        }
      },
      cancel() {
        cancelled = true
      },
    })

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
      },
    })
  }
}

export default {
  fetch: createAssistantStreamFunction(),
}
