import Link from 'next/link'
import WaitlistForm from '@/components/WaitlistForm'
import { getWaitlistCount } from '@/app/actions/waitlist'
import ScrollReveal from '@/components/ScrollReveal'

// Force dynamic rendering since we access cookies via Supabase client
export const dynamic = 'force-dynamic'

export default async function Home() {
  const waitlistCount = await getWaitlistCount()

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20 pt-24 sm:pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {/* Gradient orbs - smaller on mobile */}
          <div className="absolute top-20 -left-20 w-[400px] sm:w-[700px] h-[400px] sm:h-[700px] bg-vibe-500/40 rounded-full blur-[100px] sm:blur-[150px] animate-pulse-slow" />
          <div className="absolute bottom-20 -right-20 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-electric-500/40 rounded-full blur-[80px] sm:blur-[130px] animate-pulse-slow [animation-delay:1s]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[900px] h-[500px] sm:h-[900px] bg-cyber-500/20 rounded-full blur-[120px] sm:blur-[180px] animate-pulse-slow [animation-delay:2s]" />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}
          />

        </div>

        <div className="max-w-6xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">
            {/* Left side - Text content */}
            <div className="text-center lg:text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-vibe-500/20 to-electric-500/20 border border-vibe-500/30 rounded-full text-vibe-400 text-xs sm:text-sm font-medium mb-6 sm:mb-8 animate-fade-in">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vibe-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-vibe-500"></span>
                </span>
                {waitlistCount > 0 ? `${waitlistCount}+ builders on waitlist` : 'Now accepting early access'}
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-4 sm:mb-6 leading-[1.1] animate-fade-in [animation-delay:0.1s]">
                Showcase
                <br />
                <span className="text-gradient bg-gradient-to-r from-vibe-400 via-electric-400 to-cyber-400 bg-clip-text text-transparent">Your Vibe</span>
              </h1>

              {/* Subheadline */}
              <p className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-8 sm:mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed animate-fade-in [animation-delay:0.2s] px-2 sm:px-0">
                The portfolio platform for <span className="text-white font-medium">AI-powered builders</span>. Ship your projects, share your journey, grow your audience.
              </p>

              {/* Waitlist Form */}
              <div className="animate-fade-in [animation-delay:0.3s] mb-6 sm:mb-8 px-2 sm:px-0">
                <WaitlistForm initialCount={waitlistCount} />
              </div>

              {/* Social proof */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 animate-fade-in [animation-delay:0.4s]">
                <div className="flex -space-x-2 sm:-space-x-3">
                  {[
                    'from-vibe-400 to-vibe-600',
                    'from-electric-400 to-electric-600',
                    'from-cyber-400 to-cyber-600',
                    'from-neon-400 to-neon-600',
                    'from-amber-400 to-amber-600',
                  ].map((gradient, i) => (
                    <div
                      key={i}
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br ${gradient} border-2 border-gray-900 flex items-center justify-center`}
                      style={{ zIndex: 5 - i }}
                    >
                      <span className="text-white text-[10px] sm:text-xs font-bold">{String.fromCharCode(65 + i)}</span>
                    </div>
                  ))}
                </div>
                <div className="text-xs sm:text-sm text-center sm:text-left">
                  <p className="text-white font-medium">Join 100+ vibe coders</p>
                  <p className="text-gray-500">Building in public together</p>
                </div>
              </div>
            </div>

            {/* Right side - Floating cards preview */}
            <div className="relative h-[500px] lg:h-[600px] hidden lg:block animate-fade-in [animation-delay:0.5s]">
              {/* Main portfolio card */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 animate-float-slow">
                <div className="bg-gray-900/90 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-vibe-500/20">
                  <div className="h-40 bg-gradient-to-br from-vibe-500/50 via-electric-500/30 to-cyber-500/50" />
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vibe-500 to-electric-500" />
                      <div>
                        <div className="h-3 w-24 bg-white/30 rounded" />
                        <div className="h-2 w-16 bg-white/15 rounded mt-1.5" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 w-full bg-white/15 rounded" />
                      <div className="h-2 w-3/4 bg-white/10 rounded" />
                    </div>
                    <div className="flex gap-2 mt-4">
                      <span className="px-2 py-1 bg-vibe-500/30 text-vibe-300 rounded text-xs">AI</span>
                      <span className="px-2 py-1 bg-electric-500/30 text-electric-300 rounded text-xs">Next.js</span>
                      <span className="px-2 py-1 bg-cyber-500/30 text-cyber-300 rounded text-xs">Supabase</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating project card 1 */}
              <div className="absolute top-10 right-0 w-48 animate-float [animation-delay:0.3s]">
                <div className="bg-gray-900/80 backdrop-blur border border-white/10 rounded-xl p-3 shadow-xl">
                  <div className="h-20 bg-gradient-to-br from-neon-500/40 to-emerald-500/40 rounded-lg mb-2" />
                  <div className="h-2 w-20 bg-white/20 rounded" />
                  <div className="h-2 w-14 bg-white/10 rounded mt-1" />
                </div>
              </div>

              {/* Floating project card 2 */}
              <div className="absolute bottom-10 left-0 w-52 animate-float [animation-delay:0.7s]">
                <div className="bg-gray-900/80 backdrop-blur border border-white/10 rounded-xl p-3 shadow-xl">
                  <div className="h-24 bg-gradient-to-br from-amber-500/40 to-orange-500/40 rounded-lg mb-2" />
                  <div className="h-2 w-24 bg-white/20 rounded" />
                  <div className="h-2 w-16 bg-white/10 rounded mt-1" />
                </div>
              </div>

              {/* Stats badge */}
              <div className="absolute top-1/4 -left-4 animate-float [animation-delay:1s]">
                <div className="bg-gray-900/90 backdrop-blur border border-white/10 rounded-xl px-4 py-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-neon-500/30 flex items-center justify-center">
                      <svg className="w-4 h-4 text-neon-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">2.4k</p>
                      <p className="text-gray-500 text-xs">Views</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline update badge */}
              <div className="absolute bottom-1/4 -right-4 animate-float [animation-delay:1.3s]">
                <div className="bg-gray-900/90 backdrop-blur border border-white/10 rounded-xl px-4 py-3 shadow-xl max-w-[180px]">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-vibe-500 mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-white text-xs font-medium">Shipped v2.0!</p>
                      <p className="text-gray-500 text-xs mt-0.5">2 hours ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <a href="#features" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-gray-500 hover:text-white transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-32 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-vibe-500/5 to-transparent" />

        <div className="max-w-6xl mx-auto relative">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-12 sm:mb-20">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-electric-500/10 border border-electric-500/20 rounded-full text-electric-400 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Powerful Features
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
                Everything You Need to
                <br />
                <span className="text-gradient">Stand Out</span>
              </h2>
              <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4">
                Built specifically for AI-powered builders who ship fast and want their work seen.
              </p>
            </div>
          </ScrollReveal>

          {/* Social Proof Badge */}
          <ScrollReveal animation="fade-up" delay={100}>
            <div className="flex justify-center mb-8 sm:mb-12">
              <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-vibe-500/15 to-electric-500/15 border border-vibe-500/30 rounded-full text-white text-xs sm:text-sm font-medium">
                <div className="flex -space-x-2">
                  {[
                    'from-vibe-400 to-vibe-600',
                    'from-electric-400 to-electric-600',
                    'from-cyber-400 to-cyber-600',
                  ].map((gradient, i) => (
                    <div
                      key={i}
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br ${gradient} border-2 border-gray-900`}
                      style={{ zIndex: 3 - i }}
                    />
                  ))}
                </div>
                <span className="text-gray-300">
                  Trusted by <span className="text-white font-semibold">{waitlistCount > 0 ? `${waitlistCount}+` : '100+'}</span> AI builders
                </span>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: 'Ship in Minutes',
                description: 'Zero coding required. Connect GitHub, drop in screenshots, and go live. While others spend weeks building their portfolio site, you\'ll be sharing yours in minutes.',
                gradient: 'from-amber-500 to-orange-500',
                bg: 'from-amber-500/10 to-orange-500/10',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                ),
                title: 'Beautiful by Default',
                description: 'Look like you hired a designer without the price tag. Our dark theme with vibrant gradients makes every project screenshot pop, so recruiters and founders actually notice.',
                gradient: 'from-vibe-500 to-pink-500',
                bg: 'from-vibe-500/10 to-pink-500/10',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'Build in Public',
                description: 'Share your wins, pivots, and shipping moments in real time. Timeline updates turn casual viewers into fans who follow your journey and root for your success.',
                gradient: 'from-electric-500 to-blue-500',
                bg: 'from-electric-500/10 to-blue-500/10',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                ),
                title: 'GitHub Integration',
                description: 'Sign in once and we handle the rest. Your avatar, bio, and repos sync automatically. No copy-pasting URLs or filling out tedious forms.',
                gradient: 'from-gray-500 to-gray-700',
                bg: 'from-gray-500/10 to-gray-700/10',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ),
                title: 'Analytics & Views',
                description: 'Know exactly what\'s landing. Track profile views, project clicks, and engagement trends so you can double down on work that resonates with employers and collaborators.',
                gradient: 'from-neon-500 to-emerald-500',
                bg: 'from-neon-500/10 to-emerald-500/10',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                ),
                title: 'AI Builder Focus',
                description: 'Finally, a portfolio that celebrates vibe coding. Purpose-built for projects created with Cursor, Claude, ChatGPT, v0, and other AI tools where rapid iteration is a superpower.',
                gradient: 'from-cyber-500 to-teal-500',
                bg: 'from-cyber-500/10 to-teal-500/10',
              },
            ].map((feature, i) => (
              <ScrollReveal key={i} animation="fade-up" delay={i * 100}>
                <div
                  className={`group relative p-6 sm:p-8 bg-gradient-to-br ${feature.bg} border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl h-full`}
                >
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-4 sm:mb-5`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-20 sm:py-32 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-12 sm:mb-20">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-cyber-500/10 border border-cyber-500/20 rounded-full text-cyber-400 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Simple Process
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
                Go Live in <span className="text-gradient">3 Steps</span>
              </h2>
              <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4">
                From sign up to sharing your portfolio with the world
              </p>
            </div>
          </ScrollReveal>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-12">
              {[
                {
                  step: '01',
                  title: 'Connect GitHub',
                  description: 'One-click authentication. We\'ll import your profile and get you set up instantly.',
                  icon: (
                    <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  ),
                  color: 'vibe',
                },
                {
                  step: '02',
                  title: 'Add Projects',
                  description: 'Upload screenshots, add live demos, tag your tech stack. Show what you\'ve built.',
                  icon: (
                    <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                    </svg>
                  ),
                  color: 'electric',
                },
                {
                  step: '03',
                  title: 'Share & Grow',
                  description: 'Get your unique URL, share everywhere, and watch your audience grow.',
                  icon: (
                    <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  ),
                  color: 'cyber',
                },
              ].map((item, i) => (
                <ScrollReveal key={i} animation="fade-up" delay={i * 150}>
                  <div className="relative text-center group">
                    {/* Hover glow effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <div className={`absolute top-8 left-1/2 -translate-x-1/2 w-32 h-32 bg-${item.color}-500/20 rounded-full blur-3xl`} />
                    </div>

                    <div className="relative inline-flex mb-6 sm:mb-8 transition-transform duration-300 group-hover:scale-105">
                      <div className={`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-${item.color}-500/20 to-${item.color}-500/5 border border-${item.color}-500/30 group-hover:border-${item.color}-500/50 flex items-center justify-center text-${item.color}-400 transition-all duration-300`}>
                        {item.icon}
                      </div>
                      <span className={`absolute -top-2 -right-2 sm:-top-3 sm:-right-3 w-11 h-11 sm:w-14 sm:h-14 bg-gradient-to-br from-${item.color}-500 to-${item.color}-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-base sm:text-lg font-bold shadow-lg group-hover:shadow-xl group-hover:shadow-${item.color}-500/50 transition-all duration-300`}>
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2 sm:mb-3">{item.title}</h3>
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed max-w-xs mx-auto px-2">{item.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 sm:py-32 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-electric-500/5 to-transparent" />

        <div className="max-w-6xl mx-auto relative">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-vibe-500/10 border border-vibe-500/20 rounded-full text-vibe-400 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Simple Pricing
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
                Choose Your <span className="text-gradient">Plan</span>
              </h2>
              <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto px-4">
                Start free, upgrade when you need more. No hidden fees, cancel anytime.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Free Tier */}
            <ScrollReveal animation="fade-up" delay={0}>
              <div className="relative p-6 sm:p-8 bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300 h-full flex flex-col">
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-1 sm:mb-2">Starter</h3>
                  <p className="text-gray-400 text-xs sm:text-sm">Perfect for getting started</p>
                </div>
                <div className="mb-4 sm:mb-6">
                  <span className="text-4xl sm:text-5xl font-bold text-white">$0</span>
                  <span className="text-gray-400 ml-2 text-sm sm:text-base">/month</span>
                </div>
                <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 flex-grow">
                  {[
                    '3 projects',
                    'Basic analytics',
                    'Timeline updates',
                    'Public profile',
                    'GitHub integration',
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base text-gray-300">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-neon-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#hero"
                  className="w-full py-3 px-6 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-medium rounded-xl transition-all duration-300 text-sm sm:text-base min-h-[48px] flex items-center justify-center"
                >
                  Join Waitlist
                </a>
              </div>
            </ScrollReveal>

            {/* Pro Tier - Most Popular */}
            <ScrollReveal animation="fade-up" delay={100}>
              <div className="relative p-6 sm:p-8 bg-gradient-to-br from-vibe-500/20 to-electric-500/10 border-2 border-vibe-500/50 rounded-2xl hover:border-vibe-500/70 transition-all duration-300 md:scale-[1.02] shadow-xl shadow-vibe-500/10 h-full flex flex-col">
                <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2">
                  <span className="px-3 sm:px-4 py-1 sm:py-1.5 bg-gradient-to-r from-vibe-500 to-electric-500 text-white text-xs sm:text-sm font-medium rounded-full whitespace-nowrap">
                    Most Popular
                  </span>
                </div>
                <div className="mb-4 sm:mb-6 mt-2 sm:mt-0">
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-1 sm:mb-2">Creator</h3>
                  <p className="text-gray-400 text-xs sm:text-sm">For serious builders</p>
                </div>
                <div className="mb-4 sm:mb-6">
                  <span className="text-4xl sm:text-5xl font-bold text-white">$5</span>
                  <span className="text-gray-400 ml-2 text-sm sm:text-base">/month</span>
                </div>
                <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 flex-grow">
                  {[
                    'Unlimited projects',
                    'Advanced analytics',
                    'Custom domain',
                    'Priority support',
                    'Remove branding',
                    'Export data',
                    'API access',
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base text-gray-300">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-vibe-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#hero"
                  className="w-full py-3 px-6 bg-gradient-to-r from-vibe-500 to-electric-500 hover:from-vibe-600 hover:to-electric-600 text-white font-medium rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-vibe-500/25 text-sm sm:text-base min-h-[48px] flex items-center justify-center"
                >
                  Join Waitlist
                </a>
              </div>
            </ScrollReveal>

            {/* Team Tier */}
            <ScrollReveal animation="fade-up" delay={200}>
              <div className="relative p-6 sm:p-8 bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-white/10 rounded-2xl hover:border-white/20 transition-all duration-300 h-full flex flex-col">
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-1 sm:mb-2">Team</h3>
                  <p className="text-gray-400 text-xs sm:text-sm">For teams & agencies</p>
                </div>
                <div className="mb-4 sm:mb-6">
                  <span className="text-4xl sm:text-5xl font-bold text-white">$15</span>
                  <span className="text-gray-400 ml-2 text-sm sm:text-base">/month</span>
                </div>
                <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 flex-grow">
                  {[
                    'Everything in Creator',
                    'Up to 5 team members',
                    'Team analytics dashboard',
                    'Shared project library',
                    'White-label option',
                    'Dedicated support',
                    'Custom integrations',
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base text-gray-300">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-cyber-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#hero"
                  className="w-full py-3 px-6 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-medium rounded-xl transition-all duration-300 text-sm sm:text-base min-h-[48px] flex items-center justify-center"
                >
                  Join Waitlist
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 sm:py-32 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-10 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-cyber-500/10 border border-cyber-500/20 rounded-full text-cyber-400 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                FAQ
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
                Got <span className="text-gradient">Questions?</span>
              </h2>
              <p className="text-gray-400 text-base sm:text-lg md:text-xl px-4">
                Everything you need to know about VibePortfolio
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-3 sm:space-y-4">
            {[
              {
                question: 'What is VibePortfolio?',
                answer: 'VibePortfolio is a portfolio platform designed specifically for AI-powered builders and vibe coders. It lets you showcase projects you\'ve built using tools like Cursor, Claude, ChatGPT, and other AI assistants, with beautiful designs (both light and dark themes available) and timeline updates to share your building journey.',
              },
              {
                question: 'Is it free to use?',
                answer: 'Yes! Our Starter plan is completely free forever. You can upload up to 3 projects, get basic analytics, and have a public profile. We offer paid plans for power users who want unlimited projects, custom domains, and advanced features.',
              },
              {
                question: 'Do I need coding skills to use VibePortfolio?',
                answer: 'Not at all! VibePortfolio is designed to be no-code. Just sign in with GitHub, upload your project screenshots, add descriptions, and you\'re live. The whole setup takes less than 5 minutes.',
              },
              {
                question: 'Can I use my own custom domain?',
                answer: 'Custom domains are available on our Creator plan ($19/month) and above. You can connect any domain you own and we\'ll handle the SSL certificate automatically. Your portfolio will be accessible at yourdomain.com.',
              },
              {
                question: 'How do I get early access?',
                answer: 'Join our waitlist by entering your email at the top of this page. Early access members get lifetime access to Creator features at a discounted rate, plus exclusive access to new features before anyone else.',
              },
              {
                question: 'What makes this different from other portfolio sites?',
                answer: 'VibePortfolio is built specifically for the AI-assisted development era. We celebrate vibe coding with features like build-in-public timelines, tech stack tags for AI tools, and a community of like-minded builders. Plus, our design is optimized to make your AI-built projects look incredible.',
              },
            ].map((item, i) => (
              <ScrollReveal key={i} animation="fade-up" delay={i * 75}>
                <details className="group bg-gradient-to-br from-gray-900/50 to-gray-800/30 border border-white/10 rounded-xl sm:rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300">
                  <summary className="flex items-center justify-between p-4 sm:p-6 cursor-pointer list-none">
                    <span className="text-base sm:text-lg font-medium text-white pr-3 sm:pr-4">{item.question}</span>
                    <span className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/5 flex items-center justify-center group-open:rotate-180 transition-transform duration-300">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-0">
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed">{item.answer}</p>
                  </div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-vibe-500/10 via-electric-500/5 to-transparent" />

        <ScrollReveal animation="fade-up">
          <div className="max-w-4xl mx-auto text-center relative">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-neon-500/10 border border-neon-500/20 rounded-full text-neon-400 text-xs sm:text-sm font-medium mb-6 sm:mb-8">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Limited Early Access
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
              Ready to
              <br />
              <span className="text-gradient">Show Your Work?</span>
            </h2>

            <p className="text-gray-400 text-base sm:text-lg md:text-xl mb-8 sm:mb-12 max-w-xl mx-auto px-4">
              Join the waitlist and be among the first to create your VibePortfolio. Early members get lifetime access to all features.
            </p>

            <div className="flex justify-center mb-8 sm:mb-12 px-4">
              <WaitlistForm initialCount={waitlistCount} />
            </div>

            {/* Trust indicators */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-8 text-gray-500 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-neon-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Free forever plan
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-neon-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-neon-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Cancel anytime
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <footer className="py-12 sm:py-20 px-4 sm:px-6 border-t border-white/10 bg-gradient-to-b from-transparent to-gray-950/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-8">
            {/* Brand Column */}
            <div className="col-span-2 sm:col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-vibe-500 to-electric-500 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">VP</span>
                </div>
                <span className="text-white font-semibold text-lg">VibePortfolio</span>
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
                The portfolio platform for AI-powered builders. Ship fast, share your journey, grow your audience.
              </p>
              {/* Social Icons */}
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                  aria-label="Twitter"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                  aria-label="GitHub"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Product Column */}
            <div>
              <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Product</h4>
              <ul className="space-y-2 sm:space-y-3">
                <li>
                  <a href="#features" className="text-gray-400 hover:text-white transition-colors text-sm">Features</a>
                </li>
                <li>
                  <a href="#how-it-works" className="text-gray-400 hover:text-white transition-colors text-sm">How it Works</a>
                </li>
                <li>
                  <a href="#pricing" className="text-gray-400 hover:text-white transition-colors text-sm">Pricing</a>
                </li>
                <li>
                  <a href="#faq" className="text-gray-400 hover:text-white transition-colors text-sm">FAQ</a>
                </li>
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Company</h4>
              <ul className="space-y-2 sm:space-y-3">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">About</a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Blog</a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Careers</a>
                </li>
              </ul>
            </div>

            {/* Legal Column */}
            <div>
              <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Legal</h4>
              <ul className="space-y-2 sm:space-y-3">
                <li>
                  <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</Link>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Cookie Policy</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-10 sm:mt-16 pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-xs sm:text-sm text-center sm:text-left">
              © 2025 VibePortfolio. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-vibe-500/10 to-electric-500/10 border border-vibe-500/20 rounded-full text-vibe-400 text-xs font-medium">
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
                Built with AI
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
