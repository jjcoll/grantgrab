import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { signInWithGoogle, auth } from '../lib/firebase'

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { user, hasPaid } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const paymentRequired = searchParams.get('payment') === 'required'

  useEffect(() => {
    if (user && hasPaid) {
      navigate('/app')
    }
  }, [user, hasPaid, navigate])

  const handleGoogleSignIn = async () => {
    setLoading(true)
    setError(null)

    try {
      await signInWithGoogle()
      // After sign-in, the auth state change will trigger redirect if paid
      // If not paid, we'll show the payment option
    } catch (err) {
      setError('Failed to sign in. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleStartPayment = async () => {
    setLoading(true)
    setError(null)

    try {
      // Get the current user's ID token
      const idToken = await auth.currentUser?.getIdToken()

      if (!idToken) {
        setError('Please sign in first')
        return
      }

      // Call the Cloud Function to create payment link
      const response = await fetch('https://createpaymentlink-ytnuhwybza-ew.a.run.app', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${idToken}`,
        },
      })

      if (!response.ok) {
        throw new Error('Failed to create payment link')
      }

      const { paymentLinkUrl } = await response.json()

      // Redirect to Mollie checkout
      window.location.href = paymentLinkUrl
    } catch (err) {
      console.error('Payment error:', err)
      setError('Failed to start payment. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-surface-light flex flex-col">
      {/* Header */}
      <header className="p-4">
        <Link to="/" className="flex items-center text-xl font-bold">
          <span className="text-surface-dark">Grant</span>
          <span className="text-brand-green">Grab</span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-white border border-border rounded-card p-8 shadow-lg">
            {/* Logo */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold mb-2">
                <span className="text-surface-dark">Grant</span>
                <span className="text-brand-green">Grab</span>
              </h1>
              <p className="text-surface-dark/60">
                {user ? 'Complete your purchase to access all guides' : 'Sign in to claim your benefits'}
              </p>
            </div>

            {/* Payment Required Notice */}
            {paymentRequired && !user && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                <p className="text-amber-800 text-sm">
                  Please sign in and complete payment to access the dashboard.
                </p>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}

            {/* Not Signed In */}
            {!user && (
              <button
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full flex items-center justify-center gap-3 bg-white border border-border hover:bg-gray-50 text-surface-dark px-6 py-3 rounded-button font-medium transition-all disabled:opacity-50"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                {loading ? 'Signing in...' : 'Continue with Google'}
              </button>
            )}

            {/* Signed In but Not Paid */}
            {user && !hasPaid && (
              <div className="space-y-4">
                <div className="p-4 bg-surface-light rounded-lg">
                  <p className="font-medium text-surface-dark">{user.displayName}</p>
                  <p className="text-sm text-surface-dark/60">{user.email}</p>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="text-center mb-4">
                    <p className="text-3xl font-bold text-surface-dark">€9.99</p>
                    <p className="text-surface-dark/60 text-sm">One-time payment</p>
                  </div>

                  <button
                    onClick={handleStartPayment}
                    disabled={loading}
                    className="w-full bg-brand-green hover:bg-brand-green-hover text-white px-6 py-3 rounded-button font-semibold transition-all hover:scale-105 disabled:opacity-50"
                  >
                    {loading ? 'Redirecting to payment...' : 'Complete Purchase →'}
                  </button>

                  <p className="text-center text-xs text-surface-dark/50 mt-3">
                    30-day money-back guarantee
                  </p>
                </div>
              </div>
            )}

            {/* Back Link */}
            <div className="mt-6 text-center">
              <Link to="/" className="text-sm text-surface-dark/60 hover:text-surface-dark transition-colors">
                ← Back to home
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
