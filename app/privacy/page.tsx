import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy | VibePortfolio',
  description: 'Learn how VibePortfolio collects, uses, and protects your personal information.',
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black">
      {/* Back to Home */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>
      </div>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Privacy Policy</h1>
        <p className="text-gray-400 mb-8">Last updated: January 2026</p>

        <div className="prose prose-invert prose-gray max-w-none space-y-8">
          {/* Introduction */}
          <section>
            <p className="text-gray-300 text-lg leading-relaxed">
              At VibePortfolio, we take your privacy seriously. This policy explains what information
              we collect, how we use it, and your rights regarding your data. We&apos;ve kept it simple
              and straightforward—no legal jargon.
            </p>
          </section>

          {/* What We Collect */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">What We Collect</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              We collect minimal information needed to provide our service:
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span><strong className="text-white">Email address</strong> — When you join our waitlist, we collect your email to notify you about our launch and updates.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span><strong className="text-white">GitHub profile info</strong> — When you sign up for the full service, we&apos;ll access your public GitHub profile to help build your portfolio (repos, contributions, etc.).</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span><strong className="text-white">Usage data</strong> — Basic analytics like page views to help us improve the service. This data is anonymized.</span>
              </li>
            </ul>
          </section>

          {/* How We Use Your Data */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">How We Use Your Data</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Your data is used to:
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>Notify you when VibePortfolio launches</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>Send occasional product updates (you can unsubscribe anytime)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>Generate your portfolio from your GitHub activity</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>Improve our service based on aggregate usage patterns</span>
              </li>
            </ul>
          </section>

          {/* We Don't Sell Your Data */}
          <section className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4 flex items-center gap-3">
              <svg className="w-6 h-6 text-neon-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              We Don&apos;t Sell Your Data
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Your information is never sold, rented, or shared with third parties for marketing purposes.
              Period. We only share data with service providers essential to running VibePortfolio
              (like our hosting and database providers), and they&apos;re bound by strict confidentiality agreements.
            </p>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Cookies</h2>
            <p className="text-gray-300 leading-relaxed">
              We use minimal cookies for essential functionality like keeping you logged in.
              If we add analytics in the future, you&apos;ll be able to opt out. We don&apos;t use
              third-party advertising cookies.
            </p>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Your Rights</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              You have full control over your data:
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span><strong className="text-white">Access</strong> — Request a copy of all data we have about you</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span><strong className="text-white">Deletion</strong> — Request we delete all your data at any time</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span><strong className="text-white">Correction</strong> — Update or correct any inaccurate information</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span><strong className="text-white">Unsubscribe</strong> — Opt out of emails anytime via the unsubscribe link</span>
              </li>
            </ul>
          </section>

          {/* Data Security */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Data Security</h2>
            <p className="text-gray-300 leading-relaxed">
              We use industry-standard security measures to protect your data, including encryption
              in transit and at rest. Our infrastructure is hosted on secure, reputable cloud providers
              with strong security practices.
            </p>
          </section>

          {/* Contact */}
          <section className="bg-gradient-to-r from-vibe-500/10 to-electric-500/10 border border-vibe-500/20 rounded-xl p-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Questions?</h2>
            <p className="text-gray-300 leading-relaxed">
              If you have any questions about this privacy policy or want to exercise your data rights,
              reach out to us at{' '}
              <a href="mailto:info@vibeportfolio.tech" className="text-vibe-400 hover:text-vibe-300 transition-colors">
                info@vibeportfolio.tech
              </a>
            </p>
          </section>

          {/* Changes */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Changes to This Policy</h2>
            <p className="text-gray-300 leading-relaxed">
              We may update this policy as VibePortfolio evolves. If we make significant changes,
              we&apos;ll notify you via email. The &quot;last updated&quot; date at the top always reflects
              the most recent version.
            </p>
          </section>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="max-w-3xl mx-auto px-4 sm:px-6 py-8 border-t border-white/10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} VibePortfolio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
