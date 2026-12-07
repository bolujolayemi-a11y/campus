import { Fragment, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { CampusGuideWidget } from '../components/assistant/CampusGuideWidget'
import { getCoursesByTenant } from '../data/courses'
import { getServicesByTenant } from '../data/services'
import { campusQuestions, landingStats } from '../data/landing'
import { tenants } from '../data/tenants'
import { useAuth } from '../hooks/useAuth'
import { dashboardPath } from '../lib/permissions'
import './LandingPage.css'

export function LandingPage() {
  const { user } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [openQuestion, setOpenQuestion] = useState<number | null>(0)
  const [guideOpen, setGuideOpen] = useState(false)

  if (user) {
    return <Navigate to={dashboardPath(user.tenantId, user.role)} replace />
  }

  return (
    <main className="landing">
      <div className="landing-bg-gradient" />

      <header className="landing-header">
        <Link className="landing-brand" to="/" aria-label="Campus home">
          <span className="landing-brand__mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 13.5 16 6l11 7.5v12a1.5 1.5 0 0 1-1.5 1.5h-19A1.5 1.5 0 0 1 5 25.5v-12Z" />
              <path d="M12 27V17h8v10M3.5 14.5 16 6l12.5 8.5" />
            </svg>
          </span>
          <span>campus<span className="landing-brand__period">.</span></span>
        </Link>

        <button
          className="landing-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="landing-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
        </button>
        <nav
          className={`landing-nav${menuOpen ? ' landing-nav--open' : ''}`}
          id="landing-nav"
          aria-label="Main navigation"
        >
          <a href="#campuses" onClick={() => setMenuOpen(false)}>Our campuses</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Student experience</a>
          <a href="#faqs" onClick={() => setMenuOpen(false)}>FAQs</a>
          <Link className="landing-nav__cta" to="/login">
            Sign in <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </header>

      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-hero__content">
          <div className="landing-hero__badge">
            <span className="landing-badge__dot" />
            <span>Your campus, connected</span>
          </div>

          <h1 id="landing-title">
            Make room for<br />
            <span className="gradient-text">what’s next.</span>
          </h1>

          <p className="landing-hero__description">
            Courses, campus services and a little extra support—everything you need
            to make your day on campus feel more in sync.
          </p>

          <div className="landing-hero__actions">
            <Link className="landing-button landing-button--primary" to="/login">
              <span>Explore your campus</span>
              <span className="landing-button__icon" aria-hidden="true">→</span>
            </Link>
            <a className="landing-button landing-button--secondary" href="#experience">
              <span>Take a look around</span>
              <span className="landing-button__icon" aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="landing-hero__stats">
            {landingStats.map((stat, index) => (
              <Fragment key={stat.label}>
                <div className="stat-item">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
                {index < landingStats.length - 1 ? <div className="stat-divider" /> : null}
              </Fragment>
            ))}
          </div>
        </div>

        <div className="landing-hero__visual">
          <div className="visual-card visual-card--main">
            <div className="visual-card__header">
              <div className="visual-card__avatar">A</div>
              <div className="visual-card__info">
                <p className="visual-card__name">A good day starts here.</p>
                <p className="visual-card__role">Your campus at a glance</p>
              </div>
              <div className="visual-card__status visual-card__status--active">All in one place</div>
            </div>

            <div className="visual-card__content">
              <div className="progress-item">
                <div className="progress-item__icon" aria-hidden="true">✳</div>
                <div className="progress-item__details">
                  <span className="progress-item__title">Human-centered design</span>
                  <span className="progress-item__subtitle">Studio · Module 04</span>
                </div>
                <div className="progress-item__bar">
                  <div className="progress-item__fill" style={{ width: '60%' }} />
                </div>
              </div>

              <div className="progress-item">
                <div className="progress-item__icon" aria-hidden="true">◌</div>
                <div className="progress-item__details">
                  <span className="progress-item__title">Data &amp; society</span>
                  <span className="progress-item__subtitle">Seminar · Module 02</span>
                </div>
                <div className="progress-item__bar">
                  <div className="progress-item__fill" style={{ width: '50%' }} />
                </div>
              </div>

              <div className="ai-assistant">
                <div className="ai-assistant__icon" aria-hidden="true">✦</div>
                <div className="ai-assistant__message">
                  <span className="ai-assistant__label">Campus guide</span>
                  <span className="ai-assistant__text">A little help is always close by.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="visual-card visual-card--floating visual-card--left">
            <div className="floating-card__icon" aria-hidden="true">⌂</div>
            <div className="floating-card__content">
              <span className="floating-card__title">Around campus</span>
              <span className="floating-card__subtitle">Services when you need them</span>
            </div>
          </div>

          <div className="visual-card visual-card--floating visual-card--right">
            <div className="floating-card__icon" aria-hidden="true">✳</div>
            <div className="floating-card__content">
              <span className="floating-card__title">Make it yours</span>
              <span className="floating-card__subtitle">A space for your campus</span>
            </div>
          </div>
        </div>
      </section>

      <section className="landing-experience" id="experience">
        <div className="landing-section__header">
          <span className="section-badge">A little more in sync</span>
          <h2>
            Campus life has a lot of moving parts.<br />
            <span className="gradient-text">Your portal brings them together.</span>
          </h2>
          <p className="section-description">
            From your next class to the support you need, find your way through the day
            with less friction.
          </p>
        </div>

        <div className="experience-grid">
          <div className="experience-card">
            <div className="experience-card__icon experience-card__icon--violet">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <h3>Keep learning in view</h3>
            <p>
              Find your courses, class materials and progress without the extra digging.
            </p>
          </div>

          <div className="experience-card">
            <div className="experience-card__icon experience-card__icon--blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <h3>Get to know your campus</h3>
            <p>
              Discover the services and resources that help make campus feel like yours.
            </p>
          </div>

          <div className="experience-card">
            <div className="experience-card__icon experience-card__icon--purple">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
            </div>
            <h3>Find a helpful next step</h3>
            <p>
              Get thoughtful guidance to connect questions with the right campus resources.
            </p>
          </div>
        </div>
      </section>

      <section className="landing-campuses" id="campuses">
        <div className="landing-section__header">
          <span className="section-badge">Find your place</span>
          <h2>
            Two campuses.<br />
            <span className="gradient-text">One connected experience.</span>
          </h2>
          <p className="section-description">
            Explore each learning community and choose the space that fits your goals.
          </p>
        </div>

        <div className="campus-grid">
          {tenants.map((tenant) => {
            const courses = getCoursesByTenant(tenant.id)
            const services = getServicesByTenant(tenant.id)
            return (
              <article className="campus-card" key={tenant.id}>
                <div className="campus-card__identity">
                  <img src={tenant.theme.logo} alt="" />
                  <div>
                    <span className="campus-card__eyebrow">Campus community</span>
                    <h3>{tenant.name}</h3>
                  </div>
                </div>
                <p className="campus-card__tagline">{tenant.tagline}</p>
                <div className="campus-card__facts">
                  <span><strong>{courses.length}</strong> learning spaces</span>
                  <span><strong>{services.length}</strong> student services</span>
                </div>
                <div className="campus-card__courses" aria-label={`${tenant.shortName} courses`}>
                  {courses.slice(0, 3).map((course) => (
                    <span key={course.id}>{course.code}</span>
                  ))}
                </div>
                <Link
                  className="campus-card__link"
                  to={`/login?tenant=${tenant.id}`}
                >
                  Explore {tenant.shortName} <span aria-hidden="true">→</span>
                </Link>
              </article>
            )
          })}
        </div>
      </section>

      <section className="landing-features" id="features">
        <div className="landing-section__header landing-section__header--center">
          <span className="section-badge">The details that help</span>
          <h2>
            A little more of what<br />
            <span className="gradient-text">makes campus yours.</span>
          </h2>
        </div>

        <div className="features-grid">
          <article className="feature-item">
            <div className="feature-item__number">01</div>
            <div className="feature-item__content">
              <h3>Keep your courses close</h3>
              <p>
                See your learning space, course modules and progress together.
              </p>
            </div>
            <div className="feature-item__arrow">→</div>
          </article>

          <article className="feature-item">
            <div className="feature-item__number">02</div>
            <div className="feature-item__content">
              <h3>Campus services, together</h3>
              <p>
                Find helpful resources, from the library to study spaces and support.
              </p>
            </div>
            <div className="feature-item__arrow">→</div>
          </article>

          <article className="feature-item">
            <div className="feature-item__number">03</div>
            <div className="feature-item__content">
              <h3>Stay in the loop</h3>
              <p>
                Keep up with campus updates and the things that need your attention.
              </p>
            </div>
            <div className="feature-item__arrow">→</div>
          </article>

          <article className="feature-item">
            <div className="feature-item__number">04</div>
            <div className="feature-item__content">
              <h3>Helpful guidance, close by</h3>
              <p>
                Get a useful next step when you’re looking for the right campus resource.
              </p>
            </div>
            <div className="feature-item__arrow">→</div>
          </article>
        </div>
      </section>

      <section className="landing-faq" id="faqs">
        <div className="landing-faq__intro">
          <span className="section-badge">A few helpful answers</span>
          <h2>Getting started should feel simple.</h2>
          <p>Here are a few things students often want to know.</p>
          <button
            type="button"
            className="landing-faq__ask"
            onClick={() => setGuideOpen(true)}
          >
            Ask the Campus Guide <span aria-hidden="true">↗</span>
          </button>
        </div>
        <div className="landing-faq__list">
          {campusQuestions.map((item, index) => {
            const isExpanded = openQuestion === index
            return (
              <article className="landing-faq__item" key={item.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`landing-faq-answer-${index}`}
                    onClick={() => setOpenQuestion(isExpanded ? null : index)}
                  >
                    {item.question}
                    <span aria-hidden="true">{isExpanded ? '−' : '+'}</span>
                  </button>
                </h3>
                {isExpanded ? (
                  <p id={`landing-faq-answer-${index}`}>{item.answer}</p>
                ) : null}
              </article>
            )
          })}
        </div>
      </section>

      <section className="landing-cta">
        <div className="landing-cta__content">
          <span className="section-badge section-badge--light">Your next step starts here</span>
          <h2>Ready to find your rhythm?</h2>
          <p>
            Choose your campus and step into your learning space.
          </p>
        </div>
        <Link className="landing-button landing-button--large landing-button--campus" to="/login">
          <span>Find your campus</span>
          <span className="landing-button__icon" aria-hidden="true">→</span>
        </Link>
      </section>

      <footer className="landing-footer">
        <Link className="landing-brand landing-brand--footer" to="/" aria-label="Campus home">
          <span className="landing-brand__mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 13.5 16 6l11 7.5v12a1.5 1.5 0 0 1-1.5 1.5h-19A1.5 1.5 0 0 1 5 25.5v-12Z" />
              <path d="M12 27V17h8v10M3.5 14.5 16 6l12.5 8.5" />
            </svg>
          </span>
          <span>campus<span className="landing-brand__period">.</span></span>
        </Link>
        <div className="landing-footer__links">
          <span>A shared space for Northbridge University &amp; Harbor Tech College.</span>
          <a href="#landing-title">Back to top ↑</a>
        </div>
      </footer>
      <CampusGuideWidget isOpen={guideOpen} onOpenChange={setGuideOpen} />
    </main>
  )
}
