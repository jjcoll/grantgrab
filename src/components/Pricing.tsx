import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Pricing() {
  const { user, hasPaid } = useAuth()

  const features = [
    "Personalized eligibility check",
    "Step-by-step English guides for all benefits",
    "Document checklist for each application",
    "DUO, Zorgtoeslag & Huurtoeslag coverage",
    "Lifetime access to all updates",
    "Email support for questions",
  ]

  return (
    <section id="pricing" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto">
        <div className="bg-white border border-border rounded-card p-8 md:p-10 shadow-lg text-center">
          {/* Badge */}
          <span className="inline-block bg-brand-green/10 text-brand-green px-4 py-1 rounded-full text-sm font-semibold mb-6">
            One-time payment. Lifetime access.
          </span>

          {/* Price */}
          <div className="mb-8">
            <span className="text-6xl md:text-7xl font-extrabold text-surface-dark">€9.99</span>
            <p className="text-surface-dark/50 mt-2">No subscription. No hidden fees.</p>
          </div>

          {/* Features */}
          <ul className="text-left space-y-4 mb-8">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <svg className="w-5 h-5 text-brand-green flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-surface-dark/80">{feature}</span>
              </li>
            ))}
          </ul>

          {/* ROI Statement */}
          <div className="bg-surface-light rounded-lg p-4 mb-8">
            <p className="text-sm text-surface-dark/70">
              <span className="font-semibold text-surface-dark">Pay for itself in 1 day.</span>
              {' '}Average students claim €500+/month in benefits.
            </p>
          </div>

          {/* CTA Button */}
          {user && hasPaid ? (
            <Link
              to="/app"
              className="block w-full bg-brand-green hover:bg-brand-green-hover text-white py-4 rounded-button font-bold text-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              Go to Dashboard →
            </Link>
          ) : (
            <Link
              to="/login"
              className="block w-full bg-brand-green hover:bg-brand-green-hover text-white py-4 rounded-button font-bold text-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              Get instant access →
            </Link>
          )}

          {/* Guarantee */}
          <p className="text-sm text-surface-dark/50 mt-4">
            30-day money-back guarantee. No questions asked.
          </p>
        </div>
      </div>
    </section>
  )
}
