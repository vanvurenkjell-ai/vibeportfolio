import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Service | VibePortfolio',
  description: 'Terms and conditions for using VibePortfolio, the portfolio platform for AI-powered builders.',
}

export default function TermsOfService() {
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
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Terms of Service</h1>
        <p className="text-gray-400 mb-8">Last updated: January 2026</p>

        <div className="prose prose-invert prose-gray max-w-none space-y-8">
          {/* Introduction */}
          <section>
            <p className="text-gray-300 text-lg leading-relaxed">
              Welcome to VibePortfolio! These terms outline the rules for using our platform.
              By using VibePortfolio, you agree to these terms. We&apos;ve written them in plain English
              to make them easy to understand.
            </p>
          </section>

          {/* What We Provide */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">What VibePortfolio Provides</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              VibePortfolio is a portfolio platform designed for builders and developers. We help you:
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>Create beautiful portfolios from your GitHub activity and projects</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>Showcase your work with AI-enhanced descriptions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>Share your portfolio with potential employers and collaborators</span>
              </li>
            </ul>
          </section>

          {/* Your Account */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Your Account</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              When you create an account, you agree to:
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>Provide accurate information</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>Keep your login credentials secure</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>Be responsible for all activity under your account</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>Notify us if you suspect unauthorized access</span>
              </li>
            </ul>
          </section>

          {/* Your Content */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Your Content</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              You own everything you create on VibePortfolio. When you upload content, you:
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span><strong className="text-white">Keep ownership</strong> — Your projects, code, and content remain yours</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span><strong className="text-white">Grant us a license</strong> — You allow us to display and host your content on the platform</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span><strong className="text-white">Can export anytime</strong> — You can download or delete your content whenever you want</span>
              </li>
            </ul>
          </section>

          {/* User Responsibilities */}
          <section className="bg-white/5 border border-white/10 rounded-xl p-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">What You Agree Not to Do</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              To keep VibePortfolio safe for everyone, please don&apos;t:
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✕</span>
                <span>Upload illegal, harmful, or infringing content</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✕</span>
                <span>Impersonate others or misrepresent your identity</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✕</span>
                <span>Attempt to hack, overload, or disrupt our service</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✕</span>
                <span>Use automated tools to scrape content without permission</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-400 mt-1">✕</span>
                <span>Harass, spam, or abuse other users</span>
              </li>
            </ul>
          </section>

          {/* Account Termination */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Account Termination</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              <strong className="text-white">You can leave anytime.</strong> Delete your account through settings,
              and we&apos;ll remove your data within 30 days.
            </p>
            <p className="text-gray-300 leading-relaxed">
              <strong className="text-white">We may suspend accounts</strong> that violate these terms or engage
              in harmful behavior. We&apos;ll try to warn you first unless the violation is severe.
            </p>
          </section>

          {/* Service Availability */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Service Availability</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              VibePortfolio is provided on an &quot;as-is&quot; basis. While we work hard to keep the service
              running smoothly, we can&apos;t guarantee:
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-gray-500 mt-1">•</span>
                <span>100% uptime (though we aim for it)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-500 mt-1">•</span>
                <span>That features won&apos;t change as we improve the product</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-500 mt-1">•</span>
                <span>That the service will always be free (we&apos;ll notify you of pricing changes)</span>
              </li>
            </ul>
            <p className="text-gray-400 text-sm mt-4 italic">
              During beta, expect some rough edges. We appreciate your patience and feedback!
            </p>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Limitation of Liability</h2>
            <p className="text-gray-300 leading-relaxed">
              To the maximum extent permitted by law, VibePortfolio and its team aren&apos;t liable for any
              indirect, incidental, or consequential damages arising from your use of the service.
              Our total liability is limited to the amount you&apos;ve paid us in the past 12 months
              (if anything).
            </p>
          </section>

          {/* Paid Features */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Paid Features</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              If you subscribe to a paid plan:
            </p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>Billing is recurring (monthly or annual) unless you cancel</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>You can cancel anytime; access continues until the billing period ends</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-vibe-400 mt-1">•</span>
                <span>Refunds are handled on a case-by-case basis</span>
              </li>
            </ul>
          </section>

          {/* Changes to Terms */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Changes to These Terms</h2>
            <p className="text-gray-300 leading-relaxed">
              We may update these terms as VibePortfolio grows. For significant changes, we&apos;ll notify
              you via email or a prominent notice on the site. Continued use after changes means
              you accept the new terms.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Governing Law</h2>
            <p className="text-gray-300 leading-relaxed">
              These terms are governed by the laws of the jurisdiction where VibePortfolio is incorporated.
              Any disputes will be resolved through good-faith negotiation first.
            </p>
          </section>

          {/* Contact */}
          <section className="bg-gradient-to-r from-vibe-500/10 to-electric-500/10 border border-vibe-500/20 rounded-xl p-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4">Questions?</h2>
            <p className="text-gray-300 leading-relaxed">
              If you have questions about these terms, reach out at{' '}
              <a href="mailto:info@vibeportfolio.tech" className="text-vibe-400 hover:text-vibe-300 transition-colors">
                info@vibeportfolio.tech
              </a>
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
