import { Link } from 'react-router-dom'
import { useTenant } from '../../hooks/useTenant'
import { EmptyState } from '../ui/EmptyState'
import './CourseList.css'

export function CourseList() {
  const { tenant, courses } = useTenant()

  if (courses.length === 0) {
    return <EmptyState title="No courses yet">Nothing published for this campus.</EmptyState>
  }

  return (
    <ul className="course-list list-plain">
      {courses.map((course) => (
        <li key={course.id}>
          <Link className="course-list__item" to={`/t/${tenant.id}/courses/${course.id}`}>
            <span className="course-list__code">{course.code}</span>
            <span className="course-list__title">{course.title}</span>
            <span className="muted">{course.modules.length} modules</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
