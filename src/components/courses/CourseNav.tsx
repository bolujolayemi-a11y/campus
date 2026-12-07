import type { Course } from '../../types'
import './CourseNav.css'

export function CourseNav({
  course,
  activeModuleId,
  onSelect,
}: {
  course: Course
  activeModuleId?: string
  onSelect?: (moduleId: string) => void
}) {
  const modules = [...course.modules].sort((a, b) => a.order - b.order)

  return (
    <nav className="course-nav" aria-label={`${course.code} modules`}>
      <p className="course-nav__label">Modules</p>
      <ol>
        {modules.map((mod) => (
          <li key={mod.id}>
            <button
              type="button"
              className={`course-nav__item${activeModuleId === mod.id ? ' is-active' : ''}`}
              onClick={() => onSelect?.(mod.id)}
            >
              <span>{mod.order}.</span> {mod.title}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}
