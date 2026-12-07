import type { RequestHandler } from 'express'
import { streamSuggestService } from './groq.js'

export function createAssistantStreamHandler(
  streamSuggestion: typeof streamSuggestService = streamSuggestService,
): RequestHandler {
  return async (req, res) => {
    const { tenantId, query } = req.body as {
      tenantId?: string
      query?: string
    }
    if (!tenantId || !query?.trim()) {
      res.status(400).json({ error: 'tenantId and query are required' })
      return
    }

    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    })
    res.flushHeaders()

    let terminated = false
    res.on('close', () => {
      if (!res.writableEnded) terminated = true
    })

    try {
      for await (const event of streamSuggestion(tenantId, query.trim())) {
        if (terminated) break
        res.write(`data: ${JSON.stringify(event)}\n\n`)
      }
      if (!terminated && !res.writableEnded) res.end()
    } catch (err) {
      console.error('Assistant stream failed:', err)
      if (!terminated && !res.writableEnded) {
        res.write(
          `data: ${JSON.stringify({
            type: 'error',
            message: 'The assistant could not finish this request. Please try again.',
          })}\n\n`,
        )
        res.end()
      }
    }
  }
}
