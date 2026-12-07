import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTenant } from '../../hooks/useTenant'
import type {
  AssistantSuggestion,
  AssistantStreamEvent,
} from '../../types'
import { Button } from '../ui/Button'
import { SuggestionCard } from './SuggestionCard'
import './AssistantPanel.css'

export function AssistantPanel() {
  const { tenant } = useTenant()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [source, setSource] = useState<'groq' | 'fallback' | null>(null)
  const [draft, setDraft] = useState<AssistantSuggestion | null>(null)
  const [alternatives, setAlternatives] = useState<AssistantSuggestion[]>([])
  const [accepted, setAccepted] = useState<AssistantSuggestion | null>(null)
  const [streaming, setStreaming] = useState(false)
  const [streamedContent, setStreamedContent] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const jsonStart = streamedContent.indexOf('{')
  const assistantMessage = (
    jsonStart === -1 ? streamedContent : streamedContent.slice(0, jsonStart)
  ).trim()

  async function ask() {
    const requestQuery = query.trim()
    if (!requestQuery) return
    setSubmittedQuery(requestQuery)
    setLoading(true)
    setStreaming(true)
    setError('')
    setAccepted(null)
    setDraft(null)
    setAlternatives([])
    setStreamedContent('')
    let doneReceived = false
    try {
      const res = await fetch('/api/assistant/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tenantId: tenant.id, query: requestQuery }),
      })
      if (!res.ok) {
        throw new Error('Assistant request failed')
      }
      if (!res.body) {
        throw new Error('Empty assistant response')
      }
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          buffer += decoder.decode(value, { stream: true })
          let splitIndex
          while ((splitIndex = buffer.indexOf('\n\n')) !== -1) {
            const block = buffer.slice(0, splitIndex)
            buffer = buffer.slice(splitIndex + 2)
            const dataLine = block.split('\n').find((line) => line.startsWith('data: '))
            if (!dataLine) continue
            let event: AssistantStreamEvent
            try {
              event = JSON.parse(dataLine.slice('data: '.length)) as AssistantStreamEvent
            } catch {
              continue
            }
            if (event.type === 'delta') {
              setStreamedContent((prev) => prev + event.content)
            } else if (event.type === 'done') {
              setDraft(event.draft)
              setAlternatives(event.alternatives ?? [])
              setSource(event.source)
              setStreaming(false)
              doneReceived = true
            } else if (event.type === 'error') {
              setError(event.message)
              setDraft(null)
              setAlternatives([])
              setStreaming(false)
              doneReceived = true
            }
          }
        }
      } finally {
        reader.releaseLock()
      }
      // Flush any trailing block without a final newline separator
      const tail = buffer.trim()
      if (tail) {
        const dataLine = tail.split('\n').find((line) => line.startsWith('data: '))
        if (dataLine) {
          try {
            const event = JSON.parse(dataLine.slice('data: '.length)) as AssistantStreamEvent
            if (event.type === 'done') {
              setDraft(event.draft)
              setAlternatives(event.alternatives ?? [])
              setSource(event.source)
              setStreaming(false)
              doneReceived = true
            } else if (event.type === 'error') {
              setError(event.message)
              setDraft(null)
              setAlternatives([])
              setStreaming(false)
              doneReceived = true
            }
          } catch {
            // Ignore unparseable trailing block
          }
        }
      }
      if (!doneReceived) setStreaming(false)
    } catch {
      setError('Could not reach the assistant. Is the API server running?')
      setDraft(null)
      setAlternatives([])
      setStreaming(false)
    } finally {
      setLoading(false)
    }
  }

  function setPromptFromExample(prompt: string) {
    setQuery(prompt)
    setError('')
  }

  function accept() {
    if (!draft) return
    setAccepted(draft)
    navigate(`/t/${tenant.id}${draft.path}`)
  }

  function chooseAlternative(suggestion: AssistantSuggestion) {
    setDraft(suggestion)
    setAlternatives((prev) => prev.filter((s) => s.serviceId !== suggestion.serviceId))
    setAccepted(null)
  }

  return (
    <div className="assistant-panel stack">
      <form
        className="assistant-panel__form"
        onSubmit={(event) => {
          event.preventDefault()
          void ask()
        }}
      >
        <label className="assistant-panel__query" htmlFor="assistant-query">
          What are you looking for?
          <textarea
            id="assistant-query"
            rows={3}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “I need to book a study room”"
            aria-describedby="assistant-hint"
          />
        </label>
        <p id="assistant-hint" className="assistant-panel__hint">
          Describe what you need in a few words.
        </p>
        <div className="assistant-panel__prompts" aria-label="Example questions">
          {['Book a study room', 'Reset my password', 'Find an internship'].map((prompt) => (
            <button
              key={prompt}
              className="assistant-panel__prompt"
              type="button"
              onClick={() => setPromptFromExample(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>
        <div className="assistant-panel__submit-row">
          <Button type="submit" disabled={loading || !query.trim()}>
            {loading ? 'Finding a resource…' : 'Find a resource'}
            {!loading ? <span aria-hidden="true">→</span> : null}
          </Button>
          {source ? (
            <span className="assistant-panel__source">
              {source === 'groq' ? 'AI assisted' : 'Instant suggestion'}
            </span>
          ) : null}
        </div>
      </form>

      {error ? <p className="assistant-panel__error" role="alert">{error}</p> : null}

      {submittedQuery ? (
        <div className="assistant-panel__conversation" aria-live="polite">
          <div className="assistant-panel__message assistant-panel__message--user">
            <span className="assistant-panel__message-label">You</span>
            <p>{submittedQuery}</p>
          </div>
          {streaming || assistantMessage || draft ? (
            <div className="assistant-panel__message assistant-panel__message--assistant">
              <span className="assistant-panel__message-label">Campus guide</span>
              <p>
                {assistantMessage || draft?.reason || 'Looking for a helpful resource…'}
                {streaming ? (
                  <span className="assistant-panel__dots" aria-label="Still responding">
                    <span aria-hidden="true" />
                    <span aria-hidden="true" />
                    <span aria-hidden="true" />
                  </span>
                ) : null}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      {draft ? (
        <div className="assistant-panel__result stack" aria-live="polite">
          <div className="assistant-panel__result-heading">
            <div>
              <span className="assistant-card__eyebrow">A helpful place to start</span>
              <h3>Here’s a match</h3>
            </div>
            <span className="assistant-panel__edit-note">Edit before you continue</span>
          </div>
          <SuggestionCard draft={draft} onChange={setDraft} />
          <div className="row">
            <Button onClick={accept}>Accept & go</Button>
            <Button
              variant="ghost"
              onClick={() => {
                setDraft(null)
                setAlternatives([])
              }}
            >
              Discard
            </Button>
          </div>
          {alternatives.length > 0 ? (
            <div className="assistant-panel__alternatives">
              <p className="assistant-panel__alternatives-label">Other options</p>
              <ul className="list-plain">
                {alternatives.map((alt) => (
                  <li key={alt.serviceId}>
                    <button type="button" onClick={() => chooseAlternative(alt)}>
                      <strong>{alt.serviceName}</strong>
                      <span>{alt.reason}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}

      {accepted ? (
        <p className="assistant-panel__accepted" role="status">
          Accepted: {accepted.serviceName}
        </p>
      ) : null}
    </div>
  )
}
