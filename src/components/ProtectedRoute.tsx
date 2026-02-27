import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading, hasPaid } = useAuth()

  console.log('[ProtectedRoute] Auth state:', {
    loading,
    user: user ? { uid: user.uid, email: user.email } : null,
    hasPaid,
  })

  if (loading) {
    console.log('[ProtectedRoute] Still loading...')
    return (
      <div className="min-h-screen bg-surface-light flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-brand-green border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-surface-dark/60">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    console.log('[ProtectedRoute] No user, redirecting to /login')
    return <Navigate to="/login" replace />
  }

  if (!hasPaid) {
    console.log('[ProtectedRoute] User exists but hasPaid is false, redirecting to /login?payment=required')
    return <Navigate to="/login?payment=required" replace />
  }

  console.log('[ProtectedRoute] Access granted!')
  return <>{children}</>
}
