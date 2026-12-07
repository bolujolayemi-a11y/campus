import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useNotifications } from '../../hooks/useNotifications'
import { useTenant } from '../../hooks/useTenant'
import './StudentDashboard.css'

function formatDeadline(date: string) {
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(new Date(`${date}T00:00:00`))
}

export function StudentDashboard() {
  const { user } = useAuth()
  const { tenant, courses, services, notifications } = useTenant()
  const { unreadCount } = useNotifications()
  const campusPath = `/t/${tenant.id}`
  const totalModules = courses.reduce((total, course) => total + course.modules.length, 0)
  const recentUpdates = [...notifications]
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, 3)
  const deadlines = courses
    .flatMap((course) =>
      course.modules
        .filter((m) => m.dueDate)
        .map((m) => ({ course, module: m, dueDate: m.dueDate as string })),
    )
    .sort((a, b) => Date.parse(a.dueDate) - Date.parse(b.dueDate))
    .slice(0, 4)

  return (
    <div className="student-home">
      <header className="student-home__welcome">
        <div>
          <p className="student-home__eyebrow">Student home</p>
          <h1>Welcome back{user?.name ? `, ${user.name.split(' ')[0]}` : ''}.</h1>
          <p className="student-home__intro">
            Your learning, campus updates, and support are all in one place.
          </p>
        </div>
        <Link className="student-home__assistant-link" to={`${campusPath}/assistant`}>
          <span className="student-home__assistant-mark" aria-hidden="true">✦</span>
          <span>
            <strong>Need a hand?</strong>
            <span>Ask your Campus Guide</span>
          </span>
          <span className="student-home__link-arrow" aria-hidden="true">↗</span>
        </Link>
      </header>

      <section className="student-home__overview" aria-label="Your learning at a glance">
        <article className="student-home__metric">
          <span className="student-home__metric-icon" aria-hidden="true">▤</span>
          <div>
            <strong>{courses.length}</strong>
            <span>Enrolled courses</span>
          </div>
        </article>
        <article className="student-home__metric">
          <span className="student-home__metric-icon student-home__metric-icon--gold" aria-hidden="true">◈</span>
          <div>
            <strong>{totalModules}</strong>
            <span>Course modules</span>
          </div>
        </article>
        <article className="student-home__metric">
          <span className="student-home__metric-icon student-home__metric-icon--rose" aria-hidden="true">◉</span>
          <div>
            <strong>{unreadCount}</strong>
            <span>Unread updates</span>
          </div>
        </article>
      </section>

      <section className="student-home__section" aria-labelledby="student-courses-title">
        <div className="student-home__section-heading">
          <div>
            <p className="student-home__eyebrow">Your learning space</p>
            <h2 id="student-courses-title">My courses</h2>
          </div>
          <Link className="student-home__text-link" to={`${campusPath}/courses`}>
            View all courses <span aria-hidden="true">→</span>
          </Link>
        </div>

        {courses.length ? (
          <div className="student-home__course-grid">
            {courses.slice(0, 3).map((course, index) => (
              <Link
                className={`student-home__course student-home__course--${index % 3}`}
                key={course.id}
                to={`${campusPath}/courses/${course.id}`}
              >
                <span className="student-home__course-code">{course.code}</span>
                <span className="student-home__course-symbol" aria-hidden="true">
                  {['◌', '⌘', '✳'][index % 3]}
                </span>
                <span className="student-home__course-title">{course.title}</span>
                <span className="student-home__course-description">{course.description}</span>
                <span className="student-home__course-footer">
                  {course.modules.length} modules <span aria-hidden="true">↗</span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="student-home__empty panel">
            <h3>No courses to show yet</h3>
            <p>Your courses will appear here when you’re enrolled.</p>
          </div>
        )}
      </section>

      <section className="student-home__deadlines panel" aria-labelledby="student-deadlines-title">
        <div className="student-home__section-heading">
          <div>
            <p className="student-home__eyebrow">Coming up</p>
            <h2 id="student-deadlines-title">Upcoming deadlines</h2>
          </div>
        </div>
        {deadlines.length ? (
          <ul className="student-home__deadline-list list-plain">
            {deadlines.map(({ course, module, dueDate }) => (
              <li key={module.id}>
                <time dateTime={dueDate}>{formatDeadline(dueDate)}</time>
                <div>
                  <strong>{module.title}</strong>
                  <span>{course.code}</span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="student-home__empty-copy">No upcoming deadlines right now.</p>
        )}
      </section>

      <div className="student-home__lower-grid">
        <section className="student-home__updates panel" aria-labelledby="student-updates-title">
          <div className="student-home__section-heading">
            <div>
              <p className="student-home__eyebrow">From your campus</p>
              <h2 id="student-updates-title">Campus updates</h2>
            </div>
            <Link className="student-home__text-link" to={`${campusPath}/notifications`}>
              All updates <span aria-hidden="true">→</span>
            </Link>
          </div>
          {recentUpdates.length ? (
            <ul className="student-home__update-list list-plain">
              {recentUpdates.map((notification) => (
                <li key={notification.id}>
                  <span className="student-home__update-dot" aria-hidden="true" />
                  <div>
                    <strong>{notification.title}</strong>
                    <p>{notification.body}</p>
                  </div>
                  <time dateTime={notification.createdAt}>
                    {new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(
                      new Date(notification.createdAt),
                    )}
                  </time>
                </li>
              ))}
            </ul>
          ) : (
            <p className="student-home__empty-copy">You’re all caught up. New campus updates will appear here.</p>
          )}
        </section>

        <section className="student-home__services panel" aria-labelledby="student-services-title">
          <div className="student-home__section-heading">
            <div>
              <p className="student-home__eyebrow">Here when you need them</p>
              <h2 id="student-services-title">Campus services</h2>
            </div>
          </div>
          <ul className="student-home__service-list list-plain">
            {services.slice(0, 4).map((service) => (
              <li key={service.id}>
                <Link to={`${campusPath}${service.path}`}>
                  <span className="student-home__service-mark" aria-hidden="true">↗</span>
                  <span>{service.name}</span>
                  <span className="student-home__service-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="student-home__guide-link" to={`${campusPath}/assistant`}>
            <span aria-hidden="true">✦</span> Let the Campus Guide help you find a service
          </Link>
        </section>
      </div>
    </div>
  )
}
