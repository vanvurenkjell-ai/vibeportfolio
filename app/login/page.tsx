import Link from 'next/link'
import { signInWithGithub } from './actions'

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Side - Login Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-md">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-vibe-500/10 border border-vibe-500/20 rounded-full text-vibe-400 text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vibe-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-vibe-500"></span>
              </span>
              Join 100+ vibe coders
            </span>
          </div>

          <div className="text-center space-y-4 mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-gradient glow">
              Welcome Back
            </h1>
            <p className="text-xl text-gray-400">
              Join the community of vibe coders
            </p>
            <p className="text-gray-500">
              Sign in to showcase your AI-built projects and connect with builders
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <form action={signInWithGithub}>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-white text-gray-900 font-semibold py-3.5 px-6 rounded-xl hover:bg-gray-100 transition-all hover:scale-[1.02]"
              >
                <GitHubIcon className="w-5 h-5" />
                Continue with GitHub
              </button>
            </form>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-gray-500 text-sm">secure & instant</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            <div className="mt-6 flex items-center justify-center gap-6 text-gray-500 text-sm">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 text-neon-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                No email required
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 text-neon-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Free forever
              </span>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/"
              className="text-gray-500 hover:text-gray-300 text-sm transition-colors inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to home
            </Link>
          </div>
        </div>
      </div>

      {/* Right Side - Preview */}
      <div className="hidden lg:flex flex-1 items-center justify-center p-12 bg-gradient-to-br from-vibe-500/10 via-electric-500/5 to-cyber-500/10 border-l border-white/5">
        <div className="max-w-lg">
          <h2 className="text-2xl font-bold text-white mb-4">
            Your portfolio, your way
          </h2>
          <p className="text-gray-400 mb-8">
            Showcase your vibe-coded projects with beautiful, shareable portfolios. Track your build journey and connect with other AI-powered builders.
          </p>

          {/* Mock Portfolio Preview */}
          <div className="relative">
            {/* Browser Chrome */}
            <div className="bg-gray-900 rounded-t-xl border border-white/10 border-b-0 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 ml-4">
                <div className="bg-white/10 rounded-md px-3 py-1 text-xs text-gray-400 max-w-xs">
                  vibeportfolio.tech/yourname
                </div>
              </div>
            </div>

            {/* Preview Content */}
            <div className="bg-gray-900/80 backdrop-blur border border-white/10 border-t-0 rounded-b-xl p-6 space-y-4">
              {/* Profile Header */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-vibe-500 to-electric-500" />
                <div>
                  <div className="h-4 w-32 bg-white/20 rounded mb-2" />
                  <div className="h-3 w-24 bg-white/10 rounded" />
                </div>
              </div>

              {/* Stats */}
              <div className="flex gap-6">
                <div>
                  <div className="h-5 w-8 bg-white/20 rounded mb-1" />
                  <div className="h-3 w-12 bg-white/10 rounded" />
                </div>
                <div>
                  <div className="h-5 w-12 bg-white/20 rounded mb-1" />
                  <div className="h-3 w-16 bg-white/10 rounded" />
                </div>
              </div>

              {/* Project Cards */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {[1, 2].map((i) => (
                  <div key={i} className="bg-white/5 rounded-lg overflow-hidden border border-white/10">
                    <div className="h-20 bg-gradient-to-br from-vibe-500/30 to-electric-500/30" />
                    <div className="p-3">
                      <div className="h-3 w-20 bg-white/20 rounded mb-2" />
                      <div className="h-2 w-full bg-white/10 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-vibe-500/30 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-electric-500/30 rounded-full blur-2xl" />
          </div>

          {/* Features List */}
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { icon: '⚡', text: 'Ship in minutes' },
              { icon: '🎨', text: 'Beautiful by default' },
              { icon: '📊', text: 'Track your journey' },
              { icon: '🔗', text: 'Shareable links' },
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                <span>{feature.icon}</span>
                <span>{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-vibe-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-electric-500/20 rounded-full blur-3xl" />
      </div>
    </div>
  )
}
