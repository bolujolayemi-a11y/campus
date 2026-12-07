import { CourseList } from '../../components/courses/CourseList'
import { useTenant } from '../../hooks/useTenant'

export function CoursesPage() {
  const { tenant } = useTenant()

  return (
    <div className="stack">
      <header className="section-head">
        <h1>Courses</h1>
        <p>Catalog scoped to {tenant.name} only.</p>
      </header>
      <CourseList />
    </div>
  )
}
