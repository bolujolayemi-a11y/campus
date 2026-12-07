import Groq from 'groq-sdk'
import { getServicesByTenant } from '../src/data/services.js'
import type {
  AssistantResponse,
  AssistantStreamEvent,
  AssistantSuggestion,
  CampusService,
} from '../src/types/index.js'

/**
 * Extract the last balanced JSON object from text, tolerating natural language
 * wrapped around it (e.g. a friendly sentence before the suggestion JSON).
 */
function extractJsonObject(text: string): string | null {
  let depth = 0
  let start = -1
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (ch === '{') { if (depth === 0) start = i; depth += 1 }
    else if (ch === '}') {
      depth -= 1
      if (depth === 0 && start !== -1) return text.slice(start, i + 1)
    }
  }
  return null
}

/**
 * Score every approved service against the user's query tokens.
 * Higher score = more keyword overlap with name, description, and keywords.
 */
function scoreServices(query: string, catalog: CampusService[]) {
  const tokens = query.toLowerCase().split(/\W+/).filter(Boolean)
  return catalog
    .map((service) => {
      const hay = `${service.name} ${service.description} ${service.keywords.join(' ')}`.toLowerCase()
      const score = tokens.reduce((acc, t) => (hay.includes(t) ? acc + 1 : acc), 0)
      return { service, score }
    })
    .sort((a, b) => b.score - a.score)
}

/**
 * Convert a scored service into an editable assistant suggestion.
 * When the match is weak we ask a clarifying question instead of pretending
 * we are certain.
 */
function toSuggestion(service: CampusService, score: number): AssistantSuggestion {
  const reason =
    score <= 1
      ? `I’m not fully sure which ${service.tenantId} service fits. Could you share a bit more—like your year, program, or exactly what you need? ${service.name} is a possible starting point.`
      : `Matched your request against approved ${service.tenantId} services using keyword ranking.`
  return {
    serviceId: service.id,
    serviceName: service.name,
    reason,
    path: service.path,
  }
}

/**
 * Keyword-based fallback ranking for when Groq API is unavailable.
 * Returns the top suggestions so the user can choose the best fit.
 */
function rankFallback(query: string, catalog: CampusService[]): AssistantSuggestion[] {
  return scoreServices(query, catalog).map(({ service, score }) =>
    toSuggestion(service, score),
  )
}

/**
 * Parse AI response and validate against the tenant's service catalog.
 * Returns null if the parsed service doesn't exist in the catalog.
 */
function parseDraft(raw: string, catalog: CampusService[]): AssistantSuggestion | null {
  try {
    const cleaned = raw.replace(/```json|```/g, '').trim()
    const jsonText = extractJsonObject(cleaned) ?? cleaned
    const parsed = JSON.parse(jsonText) as Partial<AssistantSuggestion>
    const match =
      catalog.find((s) => s.id === parsed.serviceId) ||
      catalog.find((s) => s.name === parsed.serviceName)
    if (!match) return null
    return {
      serviceId: match.id,
      serviceName: parsed.serviceName?.trim() || match.name,
      reason: parsed.reason?.trim() || match.description,
      path: parsed.path?.trim() || match.path,
    }
  } catch {
    return null
  }
}

/**
 * Build the final response from a chosen draft plus keyword-ranked alternatives.
 */
function buildResponse(
  draft: AssistantSuggestion,
  query: string,
  catalog: CampusService[],
  source: 'groq' | 'fallback',
): AssistantResponse {
  const ranked = rankFallback(query, catalog)
  const alternatives = ranked
    .filter((s) => s.serviceId !== draft.serviceId)
    .slice(0, 2)
  return { draft, alternatives, source }
}

/**
 * Main service suggestion function.
 * Uses Groq AI when available, falls back to keyword ranking otherwise.
 */
export async function suggestService(
  tenantId: string,
  query: string,
): Promise<AssistantResponse> {
  const catalog = getServicesByTenant(tenantId)
  if (catalog.length === 0) {
    throw new Error('No approved services for tenant')
  }

  const env = (globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> }
  }).process?.env
  const apiKey = env?.GROQ_API_KEY
  if (!apiKey) {
    const ranked = rankFallback(query, catalog)
    return {
      draft: ranked[0],
      alternatives: ranked.slice(1, 3),
      source: 'fallback',
    }
  }

  const groq = new Groq({ apiKey })
  const model = env?.GROQ_MODEL || 'openai/gpt-oss-120b'
  const catalogJson = JSON.stringify(
    catalog.map(({ id, name, description, path, keywords }) => ({
      id,
      name,
      description,
      path,
      keywords,
    })),
  )

  const completion = await groq.chat.completions.create({
    model,
    temperature: 0.2,
    messages: [
      {
        role: 'system',
        content: `You are a campus assistant for tenant "${tenantId}".
Only recommend services from the approved catalog JSON below.
Respond with a single JSON object: {"serviceId","serviceName","reason","path"}.
Do not invent services. path must match the catalog entry.`,
      },
      {
        role: 'user',
        content: `Approved catalog: ${catalogJson}\n\nUser request: ${query}`,
      },
    ],
  })

  const content = completion.choices[0]?.message?.content ?? ''
  const parsed = parseDraft(content, catalog)
  if (parsed) {
    return buildResponse(parsed, query, catalog, 'groq')
  }

  const ranked = rankFallback(query, catalog)
  return {
    draft: ranked[0],
    alternatives: ranked.slice(1, 3),
    source: 'fallback',
  }
}

/**
 * Streaming variant of suggestService.
 * Yields Server-Sent Event shapes so the client can render the assistant's
 * response in real time (token deltas) before the final structured draft.
 */
export async function* streamSuggestService(
  tenantId: string,
  query: string,
): AsyncGenerator<AssistantStreamEvent> {
  const catalog = getServicesByTenant(tenantId)
  if (catalog.length === 0) {
    yield { type: 'error', message: 'No approved services for tenant' }
    return
  }

  const env = (globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> }
  }).process?.env
  const apiKey = env?.GROQ_API_KEY

  if (!apiKey) {
    const ranked = rankFallback(query, catalog)
    yield {
      type: 'done',
      draft: ranked[0],
      alternatives: ranked.slice(1, 3),
      source: 'fallback',
    }
    return
  }

  const groq = new Groq({ apiKey })
  const model = env?.GROQ_MODEL || 'openai/gpt-oss-120b'
  const catalogJson = JSON.stringify(
    catalog.map(({ id, name, description, path, keywords }) => ({
      id,
      name,
      description,
      path,
      keywords,
    })),
  )

  yield { type: 'start' }

  let accumulated = ''
  const completion = await groq.chat.completions.create({
    model,
    temperature: 0.2,
    stream: true,
    messages: [
      {
        role: 'system',
        content: `You are a campus assistant for tenant "${tenantId}".\nOnly recommend services from the approved catalog JSON below.\nAnswer helpfully in one short sentence, then provide ONLY a JSON object on a new line: {"serviceId","serviceName","reason","path"}.\nDo not invent services. path must match the catalog entry.\n\nApproved catalog: ${catalogJson}`,
      },
      {
        role: 'user',
        content: `User request: ${query}`,
      },
    ],
  })

  for await (const chunk of completion) {
    const content = chunk.choices[0]?.delta?.content ?? ''
    if (content) {
      accumulated += content
      yield { type: 'delta', content }
    }
  }

  const parsed = parseDraft(accumulated, catalog)
  if (parsed) {
    const response = buildResponse(parsed, query, catalog, 'groq')
    yield {
      type: 'done',
      draft: response.draft,
      alternatives: response.alternatives,
      source: response.source,
    }
    return
  }

  const ranked = rankFallback(query, catalog)
  yield {
    type: 'done',
    draft: ranked[0],
    alternatives: ranked.slice(1, 3),
    source: 'fallback',
  }
}
