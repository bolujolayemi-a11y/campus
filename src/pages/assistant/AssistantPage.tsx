import { AssistantPanel } from '../../components/assistant/AssistantPanel'
import { useTenant } from '../../hooks/useTenant'

export function AssistantPage() {
  const { tenant, services } = useTenant()

  return (
    <div className="assistant-page stack">
      <header className="section-head">
        <p className="dashboard__eyebrow">Campus guide · {tenant.shortName}</p>
        <h1>Find your next step.</h1>
        <p>
          Tell me what you need and I’ll connect you with an approved campus service.
          Review every suggestion before you go.
        </p>
      </header>

      <div className="assistant-layout">
        <section className="assistant-card" aria-label="Campus assistant">
          <div className="assistant-card__heading">
            <span className="assistant-card__mark" aria-hidden="true">✦</span>
            <div>
              <span className="assistant-card__eyebrow">Your campus guide</span>
              <h2>How can I help?</h2>
            </div>
            <span className="assistant-card__status">Ready</span>
          </div>
          <AssistantPanel />
          <p className="assistant-card__privacy">
            Suggestions only use {tenant.shortName}’s approved services.
          </p>
        </section>

        <aside className="assistant-services panel" aria-labelledby="assistant-services-title">
          <div className="assistant-services__heading">
            <p className="dashboard__eyebrow">Campus resources</p>
            <h2 id="assistant-services-title">Approved services</h2>
            <p className="muted">{services.length} resources available</p>
          </div>
          <ul className="list-plain assistant-services__list">
          {services.map((s) => (
            <li key={s.id}>
                <span className="assistant-services__dot" aria-hidden="true" />
                <div>
                  <strong>{s.name}</strong>
                  <p>{s.description}</p>
                </div>
            </li>
          ))}
          </ul>
        </aside>
      </div>
    </div>
  )
}
