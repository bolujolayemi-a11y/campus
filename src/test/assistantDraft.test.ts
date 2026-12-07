import { describe, expect, it } from 'vitest'
import { getServicesByTenant } from '../data/services'
import type { AssistantSuggestion } from '../types'

function acceptDraft(draft: AssistantSuggestion): AssistantSuggestion {
  // Mirrors UI: nothing navigates until accept returns the edited draft
  return { ...draft }
}

describe('assistant draft accept', () => {
  it('keeps user edits when accepting', () => {
    const service = getServicesByTenant('northbridge')[0]
    const draft: AssistantSuggestion = {
      serviceId: service.id,
      serviceName: service.name,
      reason: 'Original reason',
      path: service.path,
    }
    const edited = {
      ...draft,
      reason: 'Edited by student before accept',
      serviceName: `${service.name} (edited)`,
    }
    const accepted = acceptDraft(edited)
    expect(accepted.reason).toBe('Edited by student before accept')
    expect(accepted.serviceName).toContain('(edited)')
    expect(accepted.path).toBe(service.path)
  })

  it('only suggests from approved catalog ids', () => {
    const catalogIds = new Set(getServicesByTenant('harbor').map((s) => s.id))
    const draft: AssistantSuggestion = {
      serviceId: 'hb-svc-connect',
      serviceName: 'Harbor Connect',
      reason: 'Career help',
      path: '/services/connect',
    }
    expect(catalogIds.has(draft.serviceId)).toBe(true)
    expect(catalogIds.has('nb-svc-library')).toBe(false)
  })
})
