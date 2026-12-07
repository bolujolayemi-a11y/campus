/**
 * Central type definitions for the campus portal
 * Defines roles, tenants, users, courses, notifications, and AI assistant types
 */

export type Role = 'student' | 'instructor' | 'admin'
export type TenantId = 'northbridge' | 'harbor'

export interface TenantTheme {
  primary: string
  primaryDark: string
  accent: string
  surface: string
  surfaceAlt: string
  text: string
  textMuted: string
  fontDisplay: string
  fontBody: string
  logo: string
}

export interface Tenant {
  id: TenantId
  name: string
  shortName: string
  tagline: string
  theme: TenantTheme
}

export interface User {
  id: string
  tenantId: TenantId
  name: string
  email: string
  role: Role
}

export interface CourseModule {
  id: string
  title: string
  order: number
  dueDate?: string
}

export interface Course {
  id: string
  tenantId: TenantId
  code: string
  title: string
  description: string
  instructorIds: string[]
  modules: CourseModule[]
}

export interface Notification {
  id: string
  tenantId: TenantId
  title: string
  body: string
  createdAt: string
  roles: Role[]
  read?: boolean
}

export interface CampusService {
  id: string
  tenantId: TenantId
  name: string
  description: string
  path: string
  keywords: string[]
}

export interface AssistantSuggestion {
  serviceId: string
  serviceName: string
  reason: string
  path: string
}

export interface AssistantResponse {
  draft: AssistantSuggestion
  alternatives?: AssistantSuggestion[]
  source: 'groq' | 'fallback'
}

export type AssistantStreamEvent =
  | { type: 'start' }
  | { type: 'delta'; content: string }
  | {
      type: 'done'
      draft: AssistantSuggestion
      alternatives?: AssistantSuggestion[]
      source: 'groq' | 'fallback'
    }
  | { type: 'error'; message: string }
