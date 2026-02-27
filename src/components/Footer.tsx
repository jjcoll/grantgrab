import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Footer() {
  const { user, hasPaid } = useAuth()

  return (
    <footer className="bg-surface-dark py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* CTA */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Stop leaving free money on the table.
        </h2>
        <p className="text-white/60 mb-8 max-w-lg mx-auto">
          Join thousands of international students who are claiming what's rightfully theirs.
        </p>

        {user && hasPaid ? (
          <Link
            to="/app"
            className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white px-8 py-4 rounded-button font-bold text-lg transition-all hover:scale-105 hover:shadow-xl mb-12"
          >
            Go to Dashboard →
          </Link>
        ) : (
          <Link
            to="/login"
            className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white px-8 py-4 rounded-button font-bold text-lg transition-all hover:scale-105 hover:shadow-xl mb-12"
          >
            Start claiming now →
          </Link>
        )}

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          {/* Logo */}
          <Link to="/" className="inline-flex items-center justify-center text-xl font-bold mb-4">
            <span className="text-white">Grant</span>
            <span className="text-brand-green-light">Grab</span>
          </Link>

          {/* Made with love */}
          <p className="text-white/40 text-sm">
            Made with <span className="text-red-400">❤️</span> in Eindhoven for international students everywhere.
          </p>

          {/* Links */}
          <div className="flex items-center justify-center gap-6 mt-4 text-sm text-white/40">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
            <a href="mailto:hello@grantgrab.nl" className="hover:text-white/60 transition-colors">Contact</a>
          </div>

          <p className="text-white/30 text-xs mt-6">
            © {new Date().getFullYear()} GrantGrab. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
