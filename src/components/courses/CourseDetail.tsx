import { useState } from 'react'
import type { Course } from '../../types'
import { CourseNav } from './CourseNav'
import './CourseDetail.css'

export function CourseDetail({ course }: { course: Course }) {
  const sorted = [...course.modules].sort((a, b) => a.order - b.order)
  const [activeModuleId, setActiveModuleId] = useState(sorted[0]?.id)
  const active = sorted.find((m) => m.id === activeModuleId) ?? sorted[0]

  return (
    <div className="course-detail">
      <CourseNav
        course={course}
        activeModuleId={active?.id}
        onSelect={setActiveModuleId}
      />
      <article className="course-detail__content panel">
        <p className="muted">{course.code}</p>
        <h2>{course.title}</h2>
        <p>{course.description}</p>
        {active ? (
          <div className="course-detail__module">
            <h3>
              Module {active.order}: {active.title}
            </h3>
            <p className="muted">
              Sample module content for the prototype. Replace with real lessons later.
            </p>
          </div>
        ) : null}
      </article>
    </div>
  )
}
