import { useTenant } from '../../hooks/useTenant'
import './SettingsPage.css'

export function SettingsPage() {
  const { tenant } = useTenant()
  const theme = tenant.theme

  const swatches = [
    { label: 'Primary', value: theme.primary },
    { label: 'Primary dark', value: theme.primaryDark },
    { label: 'Accent', value: theme.accent },
    { label: 'Surface', value: theme.surface },
    { label: 'Surface alt', value: theme.surfaceAlt },
    { label: 'Text', value: theme.text },
    { label: 'Text muted', value: theme.textMuted },
  ]

  return (
    <div className="stack">
      <header className="section-head">
        <p className="dashboard__eyebrow">Campus administration</p>
        <h1>Tenant settings</h1>
        <p>Branding and theme configuration for {tenant.name}.</p>
      </header>

      <section className="panel">
        <h2>Identity</h2>
        <dl className="settings-list">
          <div>
            <dt>Tenant ID</dt>
            <dd>{tenant.id}</dd>
          </div>
          <div>
            <dt>Name</dt>
            <dd>{tenant.name}</dd>
          </div>
          <div>
            <dt>Short name</dt>
            <dd>{tenant.shortName}</dd>
          </div>
          <div>
            <dt>Tagline</dt>
            <dd>{tenant.tagline}</dd>
          </div>
          <div>
            <dt>Logo</dt>
            <dd>
              <img src={theme.logo} alt={`${tenant.shortName} logo`} width={48} height={48} />
            </dd>
          </div>
        </dl>
      </section>

      <section className="panel">
        <h2>Theme tokens</h2>
        <p className="muted">
          Applied as CSS variables on the document root while this tenant is active.
        </p>
        <div className="settings-swatches">
          {swatches.map((swatch) => (
            <div key={swatch.label} className="settings-swatch">
              <span
                className="settings-swatch__chip"
                style={{ backgroundColor: swatch.value }}
                aria-hidden="true"
              />
              <span className="settings-swatch__label">{swatch.label}</span>
              <code>{swatch.value}</code>
            </div>
          ))}
        </div>
        <dl className="settings-list">
          <div>
            <dt>Display font</dt>
            <dd>{theme.fontDisplay}</dd>
          </div>
          <div>
            <dt>Body font</dt>
            <dd>{theme.fontBody}</dd>
          </div>
        </dl>
      </section>

      <p className="muted">
        Demo note: settings are read-only in this prototype. Connect to a backend to
        persist branding changes.
      </p>
    </div>
  )
}
