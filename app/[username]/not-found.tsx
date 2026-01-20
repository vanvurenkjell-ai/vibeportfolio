import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="text-center space-y-6 max-w-md">
        {/* 404 Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-vibe-500/20 border border-vibe-500/30 rounded-full text-vibe-400 text-sm font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          404
        </div>

        {/* Illustration */}
        <div className="w-32 h-32 mx-auto bg-gradient-to-br from-vibe-500/20 to-electric-500/20 rounded-full flex items-center justify-center">
          <span className="text-6xl">🔍</span>
        </div>

        {/* Message */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-3">
            Portfolio Not Found
          </h1>
          <p className="text-gray-400">
            We couldn't find a portfolio with this username. The user may not exist or hasn't set up their profile yet.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-vibe-500 hover:bg-vibe-600 text-white font-medium rounded-xl transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Go Home
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/10 text-white font-medium rounded-xl transition-colors"
          >
            Create Your Portfolio
          </Link>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-vibe-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-electric-500/10 rounded-full blur-3xl" />
      </div>
    </main>
  )
}
