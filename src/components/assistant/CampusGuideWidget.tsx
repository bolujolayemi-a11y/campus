import { useState } from 'react'
import { getCoursesByTenant } from '../../data/courses'
import { getNotificationsFor } from '../../data/notifications'
import { getServicesByTenant } from '../../data/services'
import { tenants } from '../../data/tenants'
import { TenantContext } from '../../context/TenantContext'
import { AssistantPanel } from './AssistantPanel'
import './CampusGuideWidget.css'

interface CampusGuideWidgetProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
}

export function CampusGuideWidget({ isOpen, onOpenChange }: CampusGuideWidgetProps) {
  const [tenantId, setTenantId] = useState<string | null>(null)
  const tenant = tenants.find((item) => item.id === tenantId)

  return (
    <div className="campus-guide">
      {isOpen ? (
        <section
          className="campus-guide__panel"
          id="campus-guide-panel"
          aria-label="Campus Guide"
          role="region"
        >
          <header className="campus-guide__header">
            <span className="campus-guide__avatar" aria-hidden="true">✦</span>
            <div>
              <strong>Campus Guide</strong>
              <span>{tenant ? tenant.shortName : 'Your campus assistant'}</span>
            </div>
            <button
              className="campus-guide__close"
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Close Campus Guide"
            >
              ×
            </button>
          </header>

          {tenant ? (
            <TenantContext.Provider
              value={{
                tenant,
                courses: getCoursesByTenant(tenant.id),
                services: getServicesByTenant(tenant.id),
                notifications: getNotificationsFor(tenant.id, 'student'),
              }}
            >
              <div className="campus-guide__body">
                <div className="campus-guide__campus-row">
                  <span>Helping with {tenant.shortName}</span>
                  <button type="button" onClick={() => setTenantId(null)}>
                    Change campus
                  </button>
                </div>
                <AssistantPanel />
              </div>
            </TenantContext.Provider>
          ) : (
            <div className="campus-guide__choose">
              <p className="campus-guide__eyebrow">A helpful place to start</p>
              <h2>Which campus can I help with?</h2>
              <p>Choose your campus so I can point you to the right resources.</p>
              <div className="campus-guide__campuses">
                {tenants.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTenantId(item.id)}
                  >
                    <img src={item.theme.logo} alt="" />
                    <span>
                      <strong>{item.name}</strong>
                      <span>{item.tagline}</span>
                    </span>
                    <span className="campus-guide__arrow" aria-hidden="true">→</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      ) : null}

      <button
        className={`campus-guide__launcher${isOpen ? ' is-open' : ''}`}
        type="button"
        aria-expanded={isOpen}
        aria-controls="campus-guide-panel"
        onClick={() => onOpenChange(!isOpen)}
      >
        <span className="campus-guide__launcher-icon" aria-hidden="true">
          {isOpen ? '×' : '✦'}
        </span>
        <span>{isOpen ? 'Close guide' : 'Ask Campus Guide'}</span>
      </button>
    </div>
  )
}
