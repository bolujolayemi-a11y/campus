import { Link, useParams } from 'react-router-dom'
import { CourseDetail } from '../../components/courses/CourseDetail'
import { EmptyState } from '../../components/ui/EmptyState'
import { useTenant } from '../../hooks/useTenant'

export function CoursePage() {
  const { courseId = '' } = useParams()
  const { tenant, courses } = useTenant()
  const course = courses.find((c) => c.id === courseId)

  if (!course) {
    return (
      <EmptyState title="Course not found">
        That course is not part of {tenant.shortName}, or the id is wrong.{' '}
        <Link to={`/t/${tenant.id}/courses`}>Back to catalog</Link>
      </EmptyState>
    )
  }

  return (
    <div className="stack">
      <header className="section-head">
        <h1>{course.title}</h1>
        <p>{course.description}</p>
      </header>
      <CourseDetail course={course} />
    </div>
  )
}
