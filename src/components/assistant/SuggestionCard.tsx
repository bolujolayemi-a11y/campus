import type { AssistantSuggestion } from '../../types'
import './SuggestionCard.css'

export function SuggestionCard({
  draft,
  onChange,
}: {
  draft: AssistantSuggestion
  onChange: (next: AssistantSuggestion) => void
}) {
  return (
    <div className="suggestion-card panel">
      <label>
        Service name
        <input
          value={draft.serviceName}
          onChange={(e) => onChange({ ...draft, serviceName: e.target.value })}
        />
      </label>
      <label>
        Why this fits
        <textarea
          rows={3}
          value={draft.reason}
          onChange={(e) => onChange({ ...draft, reason: e.target.value })}
        />
      </label>
    </div>
  )
}
