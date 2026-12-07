import { useAuthStore } from '../store/authStore'

/**
 * Custom hook for authentication state and actions
 * Provides user data, login/logout functions, and authentication status
 */
export function useAuth() {
  const user = useAuthStore((s) => s.user)
  const login = useAuthStore((s) => s.login)
  const logout = useAuthStore((s) => s.logout)
  return { user, login, logout, isAuthenticated: Boolean(user) }
}
