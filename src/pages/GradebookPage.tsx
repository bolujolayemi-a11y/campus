import { useTenant } from '../hooks/useTenant'

export function GradebookPage() {
  const { tenant, courses } = useTenant()

  return (
    <div className="stack">
      <header className="section-head">
        <h1>Gradebook</h1>
        <p>Instructor/admin only for {tenant.shortName}.</p>
      </header>
      <ul className="list-plain stack">
        {courses.map((c) => (
          <li key={c.id} className="panel">
            <strong>
              {c.code} — {c.title}
            </strong>
            <p className="muted">Sample: {c.modules.length} module slots ready for marks.</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
