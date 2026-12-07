import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { authenticateByUserId } from '../lib/auth'
import type { User } from '../types'

/**
 * Authentication state interface
 * Manages user session with login/logout actions
 */
interface AuthState {
  user: User | null
  login: (userId: string) => boolean
  logout: () => void
}

/**
 * Authentication store using Zustand with persistence
 * Persists user session to localStorage under 'campus-auth' key
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (userId) => {
        const user = authenticateByUserId(userId)
        if (!user) return false
        set({ user })
        return true
      },
      logout: () => set({ user: null }),
    }),
    { name: 'campus-auth' },
  ),
)
