import type { Course } from '../types'

/**
 * Seed course data for demo purposes
 * Courses are tenant-isolated with associated modules and instructors
 */
export const courses: Course[] = [
  {
    id: 'nb-cs101',
    tenantId: 'northbridge',
    code: 'CS 101',
    title: 'Introduction to Computing',
    description: 'Foundations of algorithms, data, and responsible software practice.',
    instructorIds: ['nb-instructor-1'],
    modules: [
      { id: 'nb-cs101-m1', title: 'Thinking in Algorithms', order: 1, dueDate: '2026-12-08' },
      { id: 'nb-cs101-m2', title: 'Data Structures Primer', order: 2, dueDate: '2026-12-12' },
      { id: 'nb-cs101-m3', title: 'Project: Campus Map Tool', order: 3, dueDate: '2026-12-18' },
    ],
  },
  {
    id: 'nb-hist210',
    tenantId: 'northbridge',
    code: 'HIST 210',
    title: 'Rivers & Empires',
    description: 'How waterways shaped trade, culture, and power across centuries.',
    instructorIds: ['nb-instructor-1'],
    modules: [
      { id: 'nb-hist210-m1', title: 'Bridge Cities', order: 1, dueDate: '2026-12-10' },
      { id: 'nb-hist210-m2', title: 'Archive Methods', order: 2, dueDate: '2026-12-15' },
    ],
  },
  {
    id: 'nb-des150',
    tenantId: 'northbridge',
    code: 'DES 150',
    title: 'Visual Systems',
    description: 'Typography, color, and composition for digital products.',
    instructorIds: ['nb-instructor-1'],
    modules: [
      { id: 'nb-des150-m1', title: 'Type as Voice', order: 1, dueDate: '2026-12-09' },
      { id: 'nb-des150-m2', title: 'Layout Studios', order: 2, dueDate: '2026-12-16' },
    ],
  },
  {
    id: 'hb-web110',
    tenantId: 'harbor',
    code: 'WEB 110',
    title: 'Front-End Foundations',
    description: 'HTML, CSS, and accessible interfaces for production teams.',
    instructorIds: ['hb-instructor-1'],
    modules: [
      { id: 'hb-web110-m1', title: 'Semantic Markup', order: 1, dueDate: '2026-12-11' },
      { id: 'hb-web110-m2', title: 'Responsive Layouts', order: 2, dueDate: '2026-12-13' },
      { id: 'hb-web110-m3', title: 'Component Patterns', order: 3, dueDate: '2026-12-20' },
    ],
  },
  {
    id: 'hb-net220',
    tenantId: 'harbor',
    code: 'NET 220',
    title: 'Networks & Ops',
    description: 'Routing, monitoring, and cloud basics for campus IT tracks.',
    instructorIds: ['hb-instructor-1'],
    modules: [
      { id: 'hb-net220-m1', title: 'Packet Paths', order: 1, dueDate: '2026-12-14' },
      { id: 'hb-net220-m2', title: 'Observability Lab', order: 2, dueDate: '2026-12-19' },
    ],
  },
]

export function getCoursesByTenant(tenantId: string): Course[] {
  return courses.filter((c) => c.tenantId === tenantId)
}

export function getCourseById(id: string): Course | undefined {
  return courses.find((c) => c.id === id)
}
