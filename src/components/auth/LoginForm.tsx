import { useMemo, useState } from 'react'
import { useLocation, useNavigate, useSearchParams, type Location } from 'react-router-dom'
import { tenants } from '../../data/tenants'
import { getUsersByTenant } from '../../data/users'
import { useAuth } from '../../hooks/useAuth'
import { dashboardPath } from '../../lib/permissions'
import type { TenantId } from '../../types'
import { Button } from '../ui/Button'
import './LoginForm.css'

export function LoginForm() {
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const from = (location.state as { from?: Location } | null)?.from
  const redirectedTenantId = from?.pathname.match(/^\/t\/([^/]+)/)?.[1]
  const initialTenantId =
    tenants.find((tenant) => tenant.id === searchParams.get('tenant'))?.id ??
    tenants.find((tenant) => tenant.id === redirectedTenantId)?.id ??
    'northbridge'
  const [tenantId, setTenantId] = useState<TenantId>(initialTenantId)
  const [userId, setUserId] = useState(() => getUsersByTenant(initialTenantId)[0]?.id ?? '')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const tenantUsers = useMemo(() => getUsersByTenant(tenantId), [tenantId])
  const selectedTenant = useMemo(() => tenants.find(t => t.id === tenantId), [tenantId])

  function onTenantChange(next: TenantId) {
    setTenantId(next)
    const first = getUsersByTenant(next)[0]
    if (first) setUserId(first.id)
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const ok = login(userId)
    if (!ok) {
      setError('Could not sign in with that sample user.')
      return
    }
    const user = tenantUsers.find((u) => u.id === userId)
    if (!user) return
    const returnPath =
      from &&
      (from.pathname === `/t/${user.tenantId}` ||
        from.pathname.startsWith(`/t/${user.tenantId}/`))
        ? `${from.pathname}${from.search}${from.hash}`
        : dashboardPath(user.tenantId, user.role)
    navigate(returnPath)
  }

  return (
    <div className="login-form-wrapper">
      <div className="login-form__header">
        <div className="login-form__logo">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M5 13.5 16 6l11 7.5v12a1.5 1.5 0 0 1-1.5 1.5h-19A1.5 1.5 0 0 1 5 25.5v-12Z" />
            <path d="M12 27V17h8v10M3.5 14.5 16 6l12.5 8.5" />
          </svg>
        </div>
        <div>
          <h2>Welcome back</h2>
          <p>Select your campus and role to continue</p>
        </div>
      </div>

      <form className="login-form" onSubmit={onSubmit}>
        <div className="login-form__field">
          <label htmlFor="tenant-select">
            <span className="field-label">Campus</span>
            <span className="field-icon">🏛️</span>
          </label>
          <div className="select-wrapper">
            <select
              id="tenant-select"
              value={tenantId}
              onChange={(e) => onTenantChange(e.target.value as TenantId)}
              className="login-form__select"
            >
              {tenants.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            <span className="select-arrow">▼</span>
          </div>
          {selectedTenant && (
            <p className="field-hint">{selectedTenant.tagline}</p>
          )}
        </div>

        <div className="login-form__field">
          <label htmlFor="user-select">
            <span className="field-label">Sample user</span>
            <span className="field-icon">👤</span>
          </label>
          <div className="select-wrapper">
            <select
              id="user-select"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="login-form__select"
            >
              {tenantUsers.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.role})
                </option>
              ))}
            </select>
            <span className="select-arrow">▼</span>
          </div>
          <p className="field-hint">
            This is a demo environment using sample users
          </p>
        </div>

        {error && (
          <div className="login-form__error">
            <span className="error-icon">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <Button type="submit" variant="primary" className="login-form__submit">
          <span>Enter campus portal</span>
          <span className="submit-icon">→</span>
        </Button>

        <div className="login-form__footer">
          <div className="tenant-preview">
            {tenants.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`tenant-badge ${tenantId === t.id ? 'tenant-badge--active' : ''}`}
                  aria-pressed={tenantId === t.id}
                  onClick={() => onTenantChange(t.id)}
                >
                  <span
                    className="tenant-badge__color"
                    style={{ background: t.theme.primary }}
                  />
                <span className="tenant-badge__name">{t.shortName}</span>
                </button>
            ))}
          </div>
          <p className="login-form__footer-note">
            Don't have an account yet?{' '}
            <button type="button" className="footer-link" onClick={() => navigate('/signup')}>
              Create one
            </button>
          </p>
        </div>
      </form>
    </div>
  )
}
