import { Link, useLocation } from 'react-router-dom'
import { serviceGuides } from '../data/serviceGuides'
import { useTenant } from '../hooks/useTenant'
import './ServicePage.css'

export function ServicePage() {
  const { tenant, services } = useTenant()
  const location = useLocation()
  const path = location.pathname.replace(`/t/${tenant.id}`, '') || '/'
  const service = services.find((s) => s.path === path)
  const guide = service ? serviceGuides[service.id] : undefined

  if (!service || !guide) {
    return (
      <section className="service-page__missing panel">
        <p className="service-page__eyebrow">Campus resource</p>
        <h1>Service guide not found</h1>
        <p>
          This service path is not part of {tenant.shortName}’s approved catalog.
        </p>
        <Link to={`/t/${tenant.id}/assistant`}>Browse approved services</Link>
      </section>
    )
  }

  return (
    <div className="service-page stack">
      <nav className="service-page__breadcrumb" aria-label="Breadcrumb">
        <Link to={`/t/${tenant.id}/assistant`}>Campus services</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{service.name}</span>
      </nav>

      <header className="service-page__hero">
        <p className="service-page__eyebrow">{tenant.shortName} · Campus service</p>
        <h1>{service.name}</h1>
        <p className="service-page__description">{service.description}</p>
      </header>

      <div className="service-page__layout">
        <section className="service-page__main panel" aria-label={`${service.name} guide`}>
          <section aria-labelledby="service-overview-title">
            <p className="service-page__eyebrow">A helpful place to start</p>
            <h2 id="service-overview-title">How this service can help</h2>
            <p className="service-page__overview">{guide.overview}</p>
          </section>

          <section className="service-page__section" aria-labelledby="service-requests-title">
            <h2 id="service-requests-title">Common requests</h2>
            <ul className="service-page__request-list">
              {guide.commonRequests.map((request) => (
                <li key={request.title}>
                  <span className="service-page__request-mark" aria-hidden="true">↗</span>
                  <div>
                    <h3>{request.title}</h3>
                    <p>{request.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="service-page__section" aria-labelledby="service-prepare-title">
            <h2 id="service-prepare-title">Before you reach out</h2>
            <ul className="service-page__checklist">
              {guide.beforeYouReachOut.map((tip) => (
                <li key={tip}>
                  <span aria-hidden="true">✓</span>
                  {tip}
                </li>
              ))}
            </ul>
          </section>
        </section>

        <aside className="service-page__aside">
          <section className="service-page__next panel">
            <span className="service-page__next-mark" aria-hidden="true">✦</span>
            <p className="service-page__eyebrow">Your first step</p>
            <h2>{guide.firstStep.title}</h2>
            <p>{guide.firstStep.description}</p>
          </section>

          <section className="service-page__assistant">
            <p className="service-page__eyebrow">Need help choosing?</p>
            <h2>Ask your campus guide.</h2>
            <p>Explore other approved resources for {tenant.shortName}.</p>
            <Link to={`/t/${tenant.id}/assistant`}>
              Browse campus services <span aria-hidden="true">→</span>
            </Link>
          </section>
        </aside>
      </div>

      <p className="service-page__notice">
        This page is an information guide. It does not submit bookings, update records,
        or create a support request.
      </p>
    </div>
  )
}
