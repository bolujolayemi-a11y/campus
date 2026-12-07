import type { Tenant } from '../types'

/**
 * Tenant configuration for the multi-tenant campus portal
 * Each tenant has a unique ID, branding, and theme configuration
 */
export const tenants: Tenant[] = [
  {
    id: 'northbridge',
    name: 'Northbridge University',
    shortName: 'Northbridge',
    tagline: 'Learn at the confluence of craft and curiosity.',
    theme: {
      primary: '#4454e8',
      primaryDark: '#303dc1',
      accent: '#9164e8',
      surface: '#f7f8ff',
      surfaceAlt: '#eef0ff',
      text: '#20223a',
      textMuted: '#6f718c',
      fontDisplay: '"Space Grotesk", "Segoe UI", sans-serif',
      fontBody: '"Source Sans 3", "Segoe UI", sans-serif',
      logo: '/brands/northbridge.svg',
    },
  },
  {
    id: 'harbor',
    name: 'Harbor Tech College',
    shortName: 'Harbor Tech',
    tagline: 'Skills that dock with industry.',
    theme: {
      primary: '#7047c8',
      primaryDark: '#5132a2',
      accent: '#4f83ef',
      surface: '#f8f6ff',
      surfaceAlt: '#f0ebff',
      text: '#211d36',
      textMuted: '#716b88',
      fontDisplay: '"Space Grotesk", "Trebuchet MS", sans-serif',
      fontBody: '"IBM Plex Sans", "Segoe UI", sans-serif',
      logo: '/brands/harbor.svg',
    },
  },
]

export function getTenant(id: string): Tenant | undefined {
  return tenants.find((t) => t.id === id)
}
