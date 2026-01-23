import type { Metadata } from 'next'
import WaitlistForm from '@/components/WaitlistForm'
import { getWaitlistCount } from '@/app/actions/waitlist'
import ScrollReveal from '@/components/ScrollReveal'
import ComingSoonClient from './ComingSoonClient'

// Force dynamic rendering since we access cookies via Supabase client
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Coming Soon - Dashboard',
  description: 'Your VibePortfolio dashboard is almost ready. See what features are coming and get early access.',
}

export default async function ComingSoonPage() {
  const waitlistCount = await getWaitlistCount()

  return (
    <div className="min-h-screen overflow-hidden relative">
      {/* Animated background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-[#0a0a1a] to-gray-950" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-vibe-500/20 rounded-full blur-[150px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-electric-500/20 rounded-full blur-[130px] animate-pulse-slow [animation-delay:2s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-500/10 rounded-full blur-[180px] animate-pulse-slow [animation-delay:4s]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center px-4 sm:px-6 py-20 pt-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-full text-amber-400 text-sm font-medium mb-8 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            Under Construction
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1] animate-fade-in [animation-delay:0.1s]">
            Your Dashboard is
            <br />
            <span className="bg-gradient-to-r from-vibe-400 via-electric-400 to-cyber-400 bg-clip-text text-transparent">
              Almost Ready
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in [animation-delay:0.2s]">
            We&apos;re crafting an incredible dashboard and portfolio experience for you. The platform is being fine-tuned with new features, improved design, and seamless workflows.
          </p>

          {/* Progress indicator */}
          <div className="max-w-sm mx-auto mb-16 animate-fade-in [animation-delay:0.3s]">
            <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
              <span>Progress</span>
              <span className="text-vibe-400 font-semibold">95%</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-vibe-500 via-electric-500 to-cyber-500 rounded-full transition-all duration-1000"
                style={{ width: '95%' }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">Expected launch: Coming Soon</p>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Sneak Peek at What&apos;s <span className="bg-gradient-to-r from-vibe-400 to-electric-400 bg-clip-text text-transparent">Coming</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-xl mx-auto">
                A glimpse of the powerful dashboard we&apos;re building for you
              </p>
            </div>
          </ScrollReveal>

          {/* Mockup Preview */}
          <ScrollReveal animation="fade-up" delay={100}>
            <div className="relative max-w-4xl mx-auto">
              {/* Main dashboard mockup */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-gray-900/80 backdrop-blur-xl shadow-2xl shadow-vibe-500/10">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-gray-900/90">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/70" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/70" />
                    <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="px-4 py-1 bg-white/5 rounded-md text-xs text-gray-500 font-mono">
                      vibeportfolio.tech/dashboard
                    </div>
                  </div>
                </div>

                {/* Dashboard content mockup */}
                <div className="p-4 sm:p-6 md:p-8">
                  {/* Stats row */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6">
                    {[
                      { label: 'Projects', value: '12', color: 'vibe' },
                      { label: 'Total Views', value: '2.4k', color: 'electric' },
                      { label: 'Featured', value: '5', color: 'amber' },
                      { label: 'Avg Views', value: '198', color: 'neon' },
                    ].map((stat, i) => (
                      <div key={i} className="bg-white/[0.03] border border-white/10 rounded-xl p-3 sm:p-4">
                        <p className={`text-lg sm:text-2xl font-bold text-${stat.color}-400`}>{stat.value}</p>
                        <p className="text-gray-500 text-xs sm:text-sm">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Projects grid mockup */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                    {[
                      { title: 'AI Chat App', gradient: 'from-vibe-500/40 to-electric-500/40', tags: ['Next.js', 'AI'] },
                      { title: 'Vibe Dashboard', gradient: 'from-electric-500/40 to-cyber-500/40', tags: ['React', 'Charts'] },
                      { title: 'Portfolio v2', gradient: 'from-cyber-500/40 to-neon-500/40', tags: ['Tailwind', 'Supabase'] },
                    ].map((project, i) => (
                      <div key={i} className="bg-white/[0.02] border border-white/10 rounded-xl overflow-hidden">
                        <div className={`h-24 sm:h-32 bg-gradient-to-br ${project.gradient}`} />
                        <div className="p-3 sm:p-4">
                          <div className="h-3 w-24 bg-white/20 rounded mb-2" />
                          <div className="h-2 w-full bg-white/10 rounded mb-1" />
                          <div className="h-2 w-3/4 bg-white/5 rounded" />
                          <div className="flex gap-1.5 mt-3">
                            {project.tags.map((tag, j) => (
                              <span key={j} className="px-2 py-0.5 bg-white/10 rounded text-[10px] text-gray-400">{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating accent cards */}
              <div className="hidden md:block absolute -top-6 -right-6 w-48 animate-float [animation-delay:0.5s]">
                <div className="bg-gray-900/90 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-neon-500/20 flex items-center justify-center">
                      <svg className="w-4 h-4 text-neon-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">+340%</p>
                      <p className="text-gray-500 text-xs">Views this week</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden md:block absolute -bottom-4 -left-6 w-52 animate-float [animation-delay:1s]">
                <div className="bg-gray-900/90 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vibe-500 to-electric-500" />
                    <div>
                      <p className="text-white text-sm font-medium">New project shipped!</p>
                      <p className="text-gray-500 text-xs">Just now</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features Coming Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-electric-500/10 border border-electric-500/20 rounded-full text-electric-400 text-sm font-medium mb-6">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                Features
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Powerful Tools for <span className="bg-gradient-to-r from-electric-400 to-cyber-400 bg-clip-text text-transparent">Builders</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-xl mx-auto">
                Everything you need to showcase your work and grow your audience
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                ),
                title: 'Project Showcase',
                description: 'Upload and display your AI-built projects with beautiful cards',
                gradient: 'from-vibe-500 to-pink-500',
                bg: 'from-vibe-500/10 to-pink-500/10',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'Timeline Updates',
                description: 'Share your building journey with real-time timeline posts',
                gradient: 'from-electric-500 to-blue-500',
                bg: 'from-electric-500/10 to-blue-500/10',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                ),
                title: 'Custom Domains',
                description: 'Use your own domain for a professional presence',
                gradient: 'from-cyber-500 to-teal-500',
                bg: 'from-cyber-500/10 to-teal-500/10',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ),
                title: 'Analytics Dashboard',
                description: 'Track views, engagement, and growth metrics',
                gradient: 'from-neon-500 to-emerald-500',
                bg: 'from-neon-500/10 to-emerald-500/10',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                ),
                title: 'Theme Customization',
                description: 'Make your portfolio truly yours with custom themes',
                gradient: 'from-amber-500 to-orange-500',
                bg: 'from-amber-500/10 to-orange-500/10',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                ),
                title: 'GitHub Integration',
                description: 'One-click import from your GitHub repositories',
                gradient: 'from-gray-400 to-gray-600',
                bg: 'from-gray-500/10 to-gray-700/10',
              },
            ].map((feature, i) => (
              <ScrollReveal key={i} animation="fade-up" delay={i * 80}>
                <div className={`group relative p-5 sm:p-6 bg-gradient-to-br ${feature.bg} border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg h-full backdrop-blur-sm`}>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-4 shadow-lg`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-1.5">{feature.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist CTA Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-vibe-500/5 via-transparent to-transparent" />

        <ScrollReveal animation="fade-up">
          <div className="max-w-2xl mx-auto text-center relative">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-neon-500/10 border border-neon-500/20 rounded-full text-neon-400 text-sm font-medium mb-8">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Early Access
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Want to Be First in <span className="bg-gradient-to-r from-neon-400 to-emerald-400 bg-clip-text text-transparent">Line?</span>
            </h2>

            <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
              Join the waitlist and we&apos;ll notify you the moment the dashboard goes live. Early members get exclusive perks.
            </p>

            <div className="flex justify-center mb-10">
              <WaitlistForm initialCount={waitlistCount} />
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-gray-500 text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-neon-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                No spam, ever
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-neon-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Early access perks
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-neon-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Cancel anytime
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-vibe-500 to-electric-500 flex items-center justify-center">
              <span className="text-white font-bold text-[10px]">VP</span>
            </div>
            <span className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} VibePortfolio</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="/" className="hover:text-white transition-colors">Home</a>
            <a href="/privacy" className="hover:text-white transition-colors">Privacy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>

      {/* Client-side animations */}
      <ComingSoonClient />
    </div>
  )
}
