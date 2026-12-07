import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useTenant } from '../../hooks/useTenant'

export function InstructorDashboard() {
  const { user } = useAuth()
  const { tenant, courses } = useTenant()
  const mine = courses.filter((c) => c.instructorIds.includes(user?.id ?? ''))
  const sections = mine.length ? mine : courses
  const deadlines = sections
    .flatMap((course) =>
      course.modules
        .filter((m) => m.dueDate)
        .map((m) => ({ course, module: m, dueDate: m.dueDate as string })),
    )
    .sort((a, b) => Date.parse(a.dueDate) - Date.parse(b.dueDate))
    .slice(0, 4)

  return (
    <div className="dashboard stack">
      <header className="section-head">
        <p className="dashboard__eyebrow">Teaching workspace</p>
        <h1>Good to see you{user?.name ? `, ${user.name.split(' ')[0]}` : ''}.</h1>
        <p>Your {tenant.name} sections and teaching tools are all in one place.</p>
      </header>
      <section className="panel dashboard__courses">
        <div className="dashboard__section-heading">
          <div>
            <p className="dashboard__eyebrow">This term</p>
            <h2>Your sections</h2>
          </div>
          <span className="dashboard__count">{sections.length} sections</span>
        </div>
        <ul className="list-plain dashboard__course-list">
          {sections.map((c) => (
            <li key={c.id}>
              <Link className="dashboard__course-link" to={`/t/${tenant.id}/courses/${c.id}`}>
                <span className="dashboard__course-code">{c.code}</span>
                <span className="dashboard__course-title">{c.title}</span>
                <span className="dashboard__course-arrow" aria-label={`${c.modules.length} modules`}>
                  {c.modules.length} modules
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="panel">
        <div className="dashboard__section-heading">
          <div>
            <p className="dashboard__eyebrow">Coming up</p>
            <h2>Upcoming deadlines</h2>
          </div>
        </div>
        {deadlines.length ? (
          <ul className="list-plain dashboard__deadline-list">
            {deadlines.map(({ course, module, dueDate }) => (
              <li key={module.id}>
                <time dateTime={dueDate}>
                  {new Intl.DateTimeFormat(undefined, {
                    month: 'short',
                    day: 'numeric',
                  }).format(new Date(`${dueDate}T00:00:00`))}
                </time>
                <span>
                  <strong>{module.title}</strong>
                  <span className="muted"> · {course.code}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">No upcoming deadlines for your sections.</p>
        )}
      </section>
      <section className="dashboard__action-card">
        <div>
          <p className="dashboard__eyebrow">Your teaching toolkit</p>
          <h2>Keep student progress in view.</h2>
          <p>Review course marks and keep your sections moving forward.</p>
        </div>
        <Link className="dashboard__action-link" to={`/t/${tenant.id}/gradebook`}>
          Open gradebook <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  )
}
