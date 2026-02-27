import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-surface-light flex flex-col">
      <header className="p-4">
        <Link to="/" className="flex items-center text-xl font-bold">
          <span className="text-surface-dark">Grant</span>
          <span className="text-brand-green">Grab</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <p className="text-6xl font-bold text-brand-green mb-4">404</p>
          <h1 className="text-2xl font-bold text-surface-dark mb-4">
            Page not found
          </h1>
          <p className="text-surface-dark/60 mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-white px-6 py-3 rounded-button font-semibold transition-all hover:scale-105"
          >
            ← Back to home
          </Link>
        </div>
      </main>
    </div>
  )
}
