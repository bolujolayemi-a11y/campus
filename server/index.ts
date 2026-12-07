import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import { suggestService } from './groq.js'
import { createAssistantStreamHandler } from './assistantStream.js'

/**
 * Express API server for the campus portal
 * Serves the AI assistant endpoint and health check
 */

const app = express()
const port = Number(process.env.PORT || 3001)

// Middleware
app.use(cors())
app.use(express.json())

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

/**
 * AI Assistant endpoint
 * POST /api/assistant
 * Body: { tenantId: string, query: string }
 * Returns: { draft: AssistantSuggestion, source: 'groq' | 'fallback' }
 */
app.post('/api/assistant', async (req, res) => {
  try {
    const { tenantId, query } = req.body as { tenantId?: string; query?: string }
    if (!tenantId || !query?.trim()) {
      res.status(400).json({ error: 'tenantId and query are required' })
      return
    }
    const result = await suggestService(tenantId, query.trim())
    res.json(result)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Assistant failed' })
  }
})

/**
 * Streaming AI Assistant endpoint
 * POST /api/assistant/stream
 * Body: { tenantId: string, query: string }
 * Streams Server-Sent Events: {type:'delta',content} repeated, then
 * {type:'done',draft,source} (or {type:'error',message} on failure).
 */
app.post('/api/assistant/stream', createAssistantStreamHandler())

// Start server
app.listen(port, () => {
  console.log(`Campus API listening on http://localhost:${port}`)
})
