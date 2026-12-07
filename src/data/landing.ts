import { courses } from './courses'
import { services } from './services'
import { tenants } from './tenants'

export const landingStats = [
  { value: String(tenants.length), label: 'campus communities' },
  { value: String(courses.length), label: 'courses in the catalog' },
  { value: String(services.length), label: 'approved campus services' },
]

export const campusQuestions = [
  {
    question: 'How do I get into my campus space?',
    answer:
      'Choose Northbridge University or Harbor Tech College, then sign in with a student, instructor, or admin demo profile.',
  },
  {
    question: 'What can the Campus Guide help me with?',
    answer:
      'Tell it what you need—like finding a study space, getting account help, or exploring career support—and it will suggest an approved campus service.',
  },
  {
    question: 'Can I switch between campus experiences?',
    answer:
      'Yes. Each campus has its own courses, services, notices, and visual identity. Sign out to select another campus.',
  },
]
