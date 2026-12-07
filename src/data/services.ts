import type { CampusService } from '../types'

/**
 * Approved school-specific services the AI assistant may recommend
 * Each service is tenant-isolated to ensure the assistant only suggests relevant services
 */
export const services: CampusService[] = [
  {
    id: 'nb-svc-registrar',
    tenantId: 'northbridge',
    name: 'Registrar & Records',
    description: 'Transcripts, enrollment verification, and course adds/drops.',
    path: '/services/registrar',
    keywords: ['transcript', 'enroll', 'drop', 'add', 'records', 'verification'],
  },
  {
    id: 'nb-svc-library',
    tenantId: 'northbridge',
    name: 'River Hall Library',
    description: 'Book holds, research help, and study room booking.',
    path: '/services/library',
    keywords: ['book', 'study', 'research', 'library', 'room', 'hold'],
  },
  {
    id: 'nb-svc-career',
    tenantId: 'northbridge',
    name: 'Career Bridge',
    description: 'Internships, resume reviews, and employer events.',
    path: '/services/career',
    keywords: ['job', 'internship', 'resume', 'career', 'employer', 'fair'],
  },
  {
    id: 'nb-svc-wellness',
    tenantId: 'northbridge',
    name: 'Student Wellness Desk',
    description: 'Counseling appointments and wellness workshops.',
    path: '/services/wellness',
    keywords: ['counseling', 'mental', 'health', 'wellness', 'stress'],
  },
  {
    id: 'nb-svc-it',
    tenantId: 'northbridge',
    name: 'Campus IT Help',
    description: 'Password resets, LMS access, and device support.',
    path: '/services/it',
    keywords: ['password', 'login', 'lms', 'wifi', 'laptop', 'it'],
  },
  {
    id: 'hb-svc-registrar',
    tenantId: 'harbor',
    name: 'Harbor Enrollment Office',
    description: 'Program changes, certificates, and schedule adjustments.',
    path: '/services/enrollment',
    keywords: ['enroll', 'certificate', 'schedule', 'program', 'transcript'],
  },
  {
    id: 'hb-svc-lab',
    tenantId: 'harbor',
    name: 'Bay Lab Access',
    description: 'Badge activation and equipment checkout for tech labs.',
    path: '/services/labs',
    keywords: ['lab', 'badge', 'equipment', 'checkout', 'bay'],
  },
  {
    id: 'hb-svc-connect',
    tenantId: 'harbor',
    name: 'Harbor Connect',
    description: 'Industry mentors, co-op placements, and skill clinics.',
    path: '/services/connect',
    keywords: ['mentor', 'co-op', 'job', 'internship', 'career', 'clinic'],
  },
  {
    id: 'hb-svc-it',
    tenantId: 'harbor',
    name: 'Harbor Tech Support',
    description: 'Account unlocks, VPN, and classroom AV help.',
    path: '/services/support',
    keywords: ['password', 'vpn', 'account', 'av', 'support', 'it'],
  },
]

export function getServicesByTenant(tenantId: string): CampusService[] {
  return services.filter((s) => s.tenantId === tenantId)
}
