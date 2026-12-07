import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { createUser, getUsersByTenant } from '../data/users'
import { tenants } from '../data/tenants'
import { dashboardPath } from '../lib/permissions'
import type { TenantId, Role } from '../types'
import { Button } from '../components/ui/Button'
import './SignupPage.css'

type Step = 'institution' | 'role' | 'details' | 'success'

const ROLE_INFO: Record<Role, { label: string; body: string }> = {
  student: {
    label: 'Student',
    body: 'Take courses, track your progress, and access campus support services.',
  },
  instructor: {
    label: 'Instructor',
    body: 'Manage courses, post grades, and view class rosters.',
  },
  admin: {
    label: 'Administrator',
    body: 'Manage users, courses, and campus-wide settings.',
  },
}

export function SignupPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [step, setStep] = useState<Step>('institution')
  const [tenantId, setTenantId] = useState<TenantId>('northbridge')
  const [role, setRole] = useState<Role>('student')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const tenantUsers = getUsersByTenant(tenantId)
  const selectedTenant = tenants.find((t) => t.id === tenantId)

  const canProceed =
    step === 'institution' ||
    step === 'role' ||
    (step === 'details' &&
      Boolean(name.trim()) &&
      Boolean(email.trim()) &&
      password.length >= 6 &&
      password === confirmPassword)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!canProceed) return

    setSubmitting(true)
    try {
      const user = createUser({ tenantId, name, email, role })
      const ok = login(user.id)
      setSubmitting(false)
      if (!ok) {
        setError('Account created but we could not sign you in. Try logging in.')
        return
      }
      navigate(dashboardPath(user.tenantId, user.role), { replace: true })
    } catch (err) {
      setSubmitting(false)
      setError(
        err instanceof Error ? err.message : 'Could not create account. Try again.',
      )
    }
  }

  function goBack() {
    if (step === 'role') setStep('institution')
    else if (step === 'details') setStep('role')
    setError('')
  }

  const stepLabel = (s: Step) => {
    switch (s) {
      case 'institution':
        return 'Choose your campus'
      case 'role':
        return 'Choose your role'
      case 'details':
        return 'Create your account'
      case 'success':
        return 'Account created'
    }
  }

  return (
    <div className="signup-page">
      <div className="signup-page__visual">
        <div className="signup-visual__content">
          <div className="signup-badge">
            <span className="signup-badge__dot" />
            <span>Join your campus</span>
          </div>
          <h1>
            Create your account<br />
            <span className="gradient-text">in under a minute.</span>
          </h1>
          <p>
            Select your institution and role, then set up your login. You'll be
            taken straight to your campus dashboard.
          </p>
          <div className="signup-visual__features">
            <div className="visual-feature">
              <div className="visual-feature__icon visual-feature__icon--purple">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div>
                <strong>2 Campuses</strong>
                <span>Northbridge & Harbor Tech</span>
              </div>
            </div>
            <div className="visual-feature">
              <div className="visual-feature__icon visual-feature__icon--blue">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <strong>3 Roles</strong>
                <span>Student, Instructor, Admin</span>
              </div>
            </div>
            <div className="visual-feature">
              <div className="visual-feature__icon visual-feature__icon--violet">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                </svg>
              </div>
              <div>
                <strong>AI Powered</strong>
                <span>Smart campus assistant</span>
              </div>
            </div>
          </div>
        </div>
        <div className="signup-visual__decorative">
          <div className="decorative-circle decorative-circle--1" />
          <div className="decorative-circle decorative-circle--2" />
          <div className="decorative-circle decorative-circle--3" />
        </div>
      </div>
      <div className="signup-page__form">
        <form className="signup-form" onSubmit={handleSubmit} noValidate>
          <div className="signup-form__progress">
            {['institution', 'role', 'details'].map((s, i) => {
              const completed =
                (s === 'institution' && step !== 'institution') ||
                (s === 'role' && (step === 'details' || step === 'success')) ||
                (s === 'details' && step === 'success')
              return (
                <div key={s} className="signup-step">
                  <span className={`signup-step__marker ${completed ? 'completed' : ''}`}>
                    {i + 1}
                  </span>
                  <span className="signup-step__label">{stepLabel(s as Step)}</span>
                </div>
              )
            })}
          </div>

          <header className="signup-form__header">
            <h2>{stepLabel(step)}</h2>
            <p className="signup-form__sub">
              {step === 'institution'
                ? 'Pick the campus you belong to.'
                : step === 'role'
                ? 'Pick the role that fits you best.'
                : 'Enter your details to finish signing up.'}
            </p>
          </header>

          {step === 'institution' && (
            <section className="signup-section" aria-labelledby="institution-heading">
              <h3 id="institution-heading" className="visually-hidden">
                Choose your campus
              </h3>
              <div className="choice-grid">
                {tenants.map((t) => {
                  const active = tenantId === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      className={`choice-card ${
                        active ? 'choice-card--active' : ''
                      }`}
                      onClick={() => {
                        setTenantId(t.id)
                        setError('')
                      }}
                    >
                      <div className="choice-card__mark" aria-hidden="true">
                        <span
                          className="choice-card__color"
                          style={{ background: t.theme.primary }}
                        />
                      </div>
                      <div className="choice-card__body">
                        <strong className="choice-card__title">{t.name}</strong>
                        <span className="choice-card__subtitle">{t.shortName}</span>
                      </div>
                      <span className="choice-card__users">
                        {tenantUsers.length} users
                      </span>
                      {active && (
                        <span className="choice-card__check" aria-hidden="true">
                          ✓
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
              {selectedTenant && (
                <p className="choice-hint">{selectedTenant.tagline}</p>
              )}
              <div className="signup-form__actions">
                <Button type="submit" variant="primary" className="signup-form__next">
                  Continue <span aria-hidden="true">→</span>
                </Button>
              </div>
            </section>
          )}
          {step === 'role' && (
            <section className="signup-section" aria-labelledby="role-heading">
              <h3 id="role-heading" className="visually-hidden">Choose your role</h3>
              <div className="choice-grid">
                {(['student', 'instructor', 'admin'] as Role[]).map((r) => {
                  const active = role === r
                  const info = ROLE_INFO[r]
                  return (
                    <button
                      key={r}
                      type="button"
                      className={`choice-card ${
                        active ? 'choice-card--active' : ''
                      }`}
                      onClick={() => {
                        setRole(r)
                        setError('')
                      }}
                    >
                      <div className="choice-card__mark" aria-hidden="true">
                        {r === 'student' ? '🎓' : r === 'instructor' ? '👨‍🏫' : '🛡️'}
                      </div>
                      <div className="choice-card__body">
                        <strong className="choice-card__title">{info.label}</strong>
                        <span className="choice-card__subtitle">{info.body}</span>
                      </div>
                      {active && (
                        <span className="choice-card__check" aria-hidden="true">
                          ✓
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
              <div className="signup-form__actions">
                <Button variant="ghost" onClick={goBack} className="signup-form__back">
                  ← Back
                </Button>
                <Button type="submit" variant="primary" className="signup-form__next">
                  Continue <span aria-hidden="true">→</span>
                </Button>
              </div>
            </section>
          )}
          {step === 'details' && (
            <section className="signup-section details-section">
              <div className="signup-form__field">
                <label htmlFor="signup-name">
                  <span className="field-label">Full name</span>
                </label>
                <input
                  id="signup-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  required
                  autoComplete="name"
                />
              </div>

              <div className="signup-form__field">
                <label htmlFor="signup-email">
                  <span className="field-label">Email address</span>
                </label>
                <input
                  id="signup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@campus.edu"
                  required
                  autoComplete="email"
                />
              </div>

              <div className="signup-form__field">
                <label htmlFor="signup-password">
                  <span className="field-label">Password</span>
                </label>
                <input
                  id="signup-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  minLength={6}
                  required
                  autoComplete="new-password"
                />
                <p className="field-hint">At least 6 characters</p>
              </div>

              <div className="signup-form__field">
                <label htmlFor="signup-confirm">
                  <span className="field-label">Confirm password</span>
                </label>
                <input
                  id="signup-confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  autoComplete="new-password"
                />
                {password &&
                  confirmPassword &&
                  password !== confirmPassword && (
                  <p className="field-hint field-hint--error">
                    Passwords do not match
                  </p>
                )}
              </div>

              {error && (
                <div className="signup-form__error">
                  <span className="error-icon">⚠️</span>
                  <span>{error}</span>
                </div>
              )}

              <div className="signup-form__actions">
                <Button variant="ghost" onClick={goBack} className="signup-form__back">
                  ← Back
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={submitting || !canProceed}
                  className="signup-form__next"
                >
                  {submitting ? 'Creating account…' : 'Create account'}
                  <span aria-hidden="true">→</span>
                </Button>
              </div>
            </section>
          )}

          {step === 'success' && (
            <section className="signup-section success-section">
              <div className="success-card">
                <div className="success-card__mark" aria-hidden="true">✓</div>
                <h2>Welcome aboard!</h2>
                <p>
                  Your account has been created and you're signed in. You're being
                  redirected to your campus dashboard.
                </p>
              </div>
            </section>
          )}

          <footer className="signup-form__footer">
            Already have an account?{' '}
            <Button variant="ghost" onClick={() => navigate('/login', { replace: true })}>
              Sign in
            </Button>
          </footer>
        </form>
      </div>
    </div>
  )
}
