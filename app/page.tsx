import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-vibe-500/30 rounded-full blur-[120px] animate-pulse-slow" />
          <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-electric-500/30 rounded-full blur-[100px] animate-pulse-slow [animation-delay:1s]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-500/20 rounded-full blur-[150px] animate-pulse-slow [animation-delay:2s]" />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }}
          />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-vibe-500/10 border border-vibe-500/20 rounded-full text-vibe-400 text-sm font-medium mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vibe-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-vibe-500"></span>
            </span>
            Now in public beta
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in [animation-delay:0.1s]">
            Showcase Your{' '}
            <span className="text-gradient">Vibe-Coded</span>{' '}
            Projects
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in [animation-delay:0.2s]">
            The portfolio platform built for AI-powered builders.{' '}
            <span className="text-gray-300">Ship fast, share faster.</span>
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in [animation-delay:0.3s]">
            <Link
              href="/login"
              className="group px-8 py-4 bg-vibe-500 hover:bg-vibe-600 text-white font-semibold rounded-xl transition-all hover:scale-105 hover:shadow-xl hover:shadow-vibe-500/25 flex items-center justify-center gap-2"
            >
              Get Started
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="/vanvurenkjeil_cf60"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              See Example
            </Link>
          </div>

          {/* Social proof mini */}
          <div className="mt-16 flex items-center justify-center gap-4 text-gray-500 text-sm animate-fade-in [animation-delay:0.4s]">
            <div className="flex -space-x-2">
              {['🟣', '🔵', '🟢', '🟡'].map((color, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-vibe-500 to-electric-500 border-2 border-gray-900 flex items-center justify-center text-xs"
                >
                  {color}
                </div>
              ))}
            </div>
            <span>Join 100+ vibe coders</span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-vibe-500/5 to-transparent" />

        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Why VibePortfolio?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Built by vibe coders, for vibe coders. Everything you need to showcase your AI-powered projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '⚡',
                title: 'Built for Speed',
                description: 'Created for builders who ship in days, not months. No bloat, just vibes.',
                gradient: 'from-amber-500/20 to-orange-500/20',
                border: 'border-amber-500/20',
              },
              {
                icon: '🎨',
                title: 'Beautiful Portfolios',
                description: 'Stunning, shareable pages that make your work shine. Zero design skills needed.',
                gradient: 'from-vibe-500/20 to-pink-500/20',
                border: 'border-vibe-500/20',
              },
              {
                icon: '📊',
                title: 'Track Your Journey',
                description: 'Document your build-in-public timeline. Show the world how you shipped.',
                gradient: 'from-electric-500/20 to-blue-500/20',
                border: 'border-electric-500/20',
              },
              {
                icon: '🚀',
                title: 'No Code Required',
                description: 'Just add your projects and share. Your portfolio is ready in minutes.',
                gradient: 'from-neon-500/20 to-emerald-500/20',
                border: 'border-neon-500/20',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className={`group p-6 bg-gradient-to-br ${feature.gradient} border ${feature.border} rounded-2xl hover:scale-105 transition-all duration-300 hover:shadow-xl`}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-gray-400 text-lg">
              Get your portfolio live in under 5 minutes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Sign in with GitHub',
                description: 'One click to connect. We use your GitHub profile to get you started.',
                icon: (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                ),
              },
              {
                step: '02',
                title: 'Add your projects',
                description: 'Upload screenshots, add demos, and tag your tech stack. AI-assisted descriptions coming soon.',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                  </svg>
                ),
              },
              {
                step: '03',
                title: 'Share your portfolio',
                description: 'Get your unique URL and share on X, LinkedIn, or anywhere. Track views and engagement.',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                ),
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                {/* Connector line */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-gradient-to-r from-vibe-500/50 to-transparent" />
                )}

                <div className="text-center">
                  <div className="relative inline-flex mb-6">
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-vibe-500/20 to-electric-500/20 border border-white/10 flex items-center justify-center text-vibe-400">
                      {item.icon}
                    </div>
                    <span className="absolute -top-2 -right-2 w-8 h-8 bg-vibe-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-vibe-500/5 to-transparent" />

        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-neon-500/10 border border-neon-500/20 rounded-full text-neon-400 text-sm font-medium mb-8">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Trusted by builders
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Join <span className="text-gradient">100+</span> vibe coders
            <br />showcasing their work
          </h2>

          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            From weekend projects to startup MVPs, VibePortfolio is where AI-powered builders share their creations.
          </p>

          {/* Example portfolios preview */}
          <div className="flex justify-center gap-4 mb-12">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-64 h-40 bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-xl overflow-hidden hover:scale-105 transition-transform"
              >
                <div className="h-24 bg-gradient-to-br from-vibe-500/30 to-electric-500/30" />
                <div className="p-3">
                  <div className="h-2 w-20 bg-white/20 rounded mb-2" />
                  <div className="h-2 w-32 bg-white/10 rounded" />
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
          >
            Create Your Portfolio
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <Link href="/" className="text-gradient font-bold text-xl">
                VibePortfolio
              </Link>
              <div className="flex items-center gap-4 text-gray-500 text-sm">
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
                <Link href="/login" className="hover:text-white transition-colors">Login</Link>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-vibe-500/10 border border-vibe-500/20 rounded-full text-vibe-400 text-xs font-medium">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
                Built with vibe coding in 2 days
              </span>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/5 text-center text-gray-600 text-sm">
            © 2026 VibePortfolio. Ship fast, share faster.
          </div>
        </div>
      </footer>
    </div>
  )
}
