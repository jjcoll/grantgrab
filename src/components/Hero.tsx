import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Hero() {
  const { user, hasPaid } = useAuth()

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* Social Proof Pill */}
        <div className="inline-flex items-center gap-3 bg-white border border-border rounded-full px-4 py-2 mb-8 shadow-sm">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-blue-400 border-2 border-white"></div>
            <div className="w-6 h-6 rounded-full bg-green-400 border-2 border-white"></div>
            <div className="w-6 h-6 rounded-full bg-yellow-400 border-2 border-white"></div>
            <div className="w-6 h-6 rounded-full bg-red-400 border-2 border-white"></div>
            <div className="w-6 h-6 rounded-full bg-purple-400 border-2 border-white"></div>
          </div>
          <span className="text-sm text-surface-dark/70 font-medium">
            Join 2,800+ students claiming their benefits
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-surface-dark leading-tight mb-6">
          You're leaving{' '}
          <span className="text-brand-green">€500+/month</span>
          {' '}on the table.
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-surface-dark/70 max-w-2xl mx-auto mb-10 leading-relaxed">
          As an international student in the Netherlands, you're eligible for government benefits
          you probably don't know about. We help you find and claim every euro you deserve.
        </p>

        {/* CTA Button */}
        {user && hasPaid ? (
          <Link
            to="/app"
            className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white px-8 py-4 rounded-button font-bold text-lg transition-all hover:scale-105 hover:shadow-xl"
          >
            Go to Dashboard <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <Link
            to="/login"
            className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white px-8 py-4 rounded-button font-bold text-lg transition-all hover:scale-105 hover:shadow-xl"
          >
            Start claiming <span aria-hidden="true">→</span>
            <span className="ml-1 text-white/80 font-normal">€9.99 one-time</span>
          </Link>
        )}

        {/* Trust Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-sm text-surface-dark/60">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>No Dutch required</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>Step-by-step guides</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>30-day guarantee</span>
          </div>
        </div>
      </div>
    </section>
  )
}
