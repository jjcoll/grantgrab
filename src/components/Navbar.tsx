import { useState } from 'react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-surface-light/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center text-xl font-bold">
            <span className="text-surface-dark">Grant</span>
            <span className="text-brand-green">Grab</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-surface-dark/70 hover:text-surface-dark transition-colors font-medium">
              How it works
            </a>
            <a href="#benefits" className="text-surface-dark/70 hover:text-surface-dark transition-colors font-medium">
              Benefits
            </a>
            <a href="#pricing" className="text-surface-dark/70 hover:text-surface-dark transition-colors font-medium">
              Pricing
            </a>
          </div>

          {/* CTA Button */}
          <a
            href="#pricing"
            className="hidden md:inline-flex items-center gap-1 bg-brand-green hover:bg-brand-green-hover text-white px-5 py-2.5 rounded-button font-semibold transition-all hover:scale-105 hover:shadow-lg"
          >
            Claim your grants <span aria-hidden="true">→</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-surface-dark"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <a
                href="#how-it-works"
                onClick={() => setIsMenuOpen(false)}
                className="text-surface-dark/70 hover:text-surface-dark transition-colors font-medium"
              >
                How it works
              </a>
              <a
                href="#benefits"
                onClick={() => setIsMenuOpen(false)}
                className="text-surface-dark/70 hover:text-surface-dark transition-colors font-medium"
              >
                Benefits
              </a>
              <a
                href="#pricing"
                onClick={() => setIsMenuOpen(false)}
                className="text-surface-dark/70 hover:text-surface-dark transition-colors font-medium"
              >
                Pricing
              </a>
              <a
                href="#pricing"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1 bg-brand-green hover:bg-brand-green-hover text-white px-5 py-2.5 rounded-button font-semibold transition-all"
              >
                Claim your grants <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
