import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function SuccessPage() {
  const [countdown, setCountdown] = useState(5)
  const { refreshPaymentStatus } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    // Refresh the token to get updated claims
    refreshPaymentStatus()
  }, [refreshPaymentStatus])

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          navigate('/app')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [navigate])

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
        <div className="text-center max-w-md">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-surface-dark mb-4">
            Payment Successful!
          </h1>

          {/* Message */}
          <p className="text-surface-dark/60 mb-8">
            Welcome to GrantGrab! You now have lifetime access to all our guides and resources.
            Let's start claiming your benefits.
          </p>

          {/* CTA */}
          <Link
            to="/app"
            className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white px-8 py-4 rounded-button font-bold text-lg transition-all hover:scale-105"
          >
            Go to Dashboard →
          </Link>

          {/* Countdown */}
          <p className="text-sm text-surface-dark/50 mt-4">
            Redirecting automatically in {countdown} seconds...
          </p>
        </div>
      </main>
    </div>
  )
}
