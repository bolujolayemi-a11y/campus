import { Navigate } from 'react-router-dom'
import { LoginForm } from '../components/auth/LoginForm'
import { useAuth } from '../hooks/useAuth'
import { dashboardPath } from '../lib/permissions'
import './LoginPage.css'

export function LoginPage() {
  const { user } = useAuth()
  if (user) {
    return <Navigate to={dashboardPath(user.tenantId, user.role)} replace />
  }

  return (
    <div className="login-page">
      <div className="login-page__visual">
        <div className="login-visual__content">
          <div className="login-visual__badge">
            <span className="login-badge__dot" />
            <span>Your campus, all in one place</span>
          </div>
          
          <h1>
            One platform,<br />
            <span className="gradient-text">many institutions.</span>
          </h1>
          
          <p>
            Experience isolated learning environments with role-based access, 
            custom themes, and AI-powered assistance. 
            Choose your campus and role to explore.
          </p>

          <div className="login-visual__features">
            <div className="visual-feature">
              <div className="visual-feature__icon visual-feature__icon--purple">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div>
                <strong>2 Campuses</strong>
                <span>Northbridge & Harbor Tech</span>
              </div>
            </div>

            <div className="visual-feature">
              <div className="visual-feature__icon visual-feature__icon--blue">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <strong>3 Roles</strong>
                <span>Student, Instructor, Admin</span>
              </div>
            </div>

            <div className="visual-feature">
              <div className="visual-feature__icon visual-feature__icon--violet">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                </svg>
              </div>
              <div>
                <strong>AI Powered</strong>
                <span>Smart campus assistant</span>
              </div>
            </div>
          </div>
        </div>

        <div className="login-visual__decorative">
          <div className="decorative-circle decorative-circle--1" />
          <div className="decorative-circle decorative-circle--2" />
          <div className="decorative-circle decorative-circle--3" />
        </div>
      </div>

      <div className="login-page__form">
        <LoginForm />
      </div>
    </div>
  )
}
