'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  // Scroll detection for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Smooth scroll handler for anchor links
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault()
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav className={`fixed top-3 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[calc(100%-1.5rem)] max-w-6xl ${
      isScrolled || !isHomePage
        ? 'bg-[var(--nav-bg)]/80 backdrop-blur-xl border border-[var(--card-border)] shadow-lg shadow-black/10 rounded-2xl'
        : 'bg-[var(--nav-bg)]/40 backdrop-blur-md border border-white/5 rounded-2xl'
    }`}>
      <div className="px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group transition-transform duration-200 hover:scale-105">
            <span className="text-gradient bg-gradient-to-r from-vibe-400 to-electric-400 bg-clip-text text-transparent font-bold text-lg group-hover:opacity-90 transition-opacity">
              VibePortfolio
            </span>
          </Link>

          {/* Center - Navigation links (only on homepage) */}
          {isHomePage && (
            <div className="hidden md:flex items-center gap-1">
              <a
                href="#features"
                onClick={(e) => handleSmoothScroll(e, 'features')}
                className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                onClick={(e) => handleSmoothScroll(e, 'how-it-works')}
                className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
              >
                How it Works
              </a>
              <a
                href="#pricing"
                onClick={(e) => handleSmoothScroll(e, 'pricing')}
                className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
              >
                Pricing
              </a>
              <a
                href="#faq"
                onClick={(e) => handleSmoothScroll(e, 'faq')}
                className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
              >
                FAQ
              </a>
            </div>
          )}

          {/* Right side */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  )
}
