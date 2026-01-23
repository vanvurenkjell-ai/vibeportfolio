import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import Navbar from '@/components/Navbar'
import { GA_MEASUREMENT_ID } from '@/lib/analytics'

const inter = Inter({ subsets: ['latin'] })

const siteUrl = 'https://vibeportfolio.tech'
const siteName = 'VibePortfolio'
const siteDescription = 'The portfolio platform for AI-powered builders. Ship your projects in minutes, track your journey, and grow your audience. Join 100+ vibe coders building in public.'

export const metadata: Metadata = {
  // Basic metadata
  title: {
    default: 'VibePortfolio - Showcase Your AI-Built Projects',
    template: '%s | VibePortfolio',
  },
  description: siteDescription,
  keywords: [
    'portfolio',
    'AI builder',
    'vibe coder',
    'projects',
    'showcase',
    'developer portfolio',
    'build in public',
    'AI projects',
    'Cursor',
    'Claude',
    'ChatGPT',
    'v0',
  ],
  authors: [{ name: 'VibePortfolio Team' }],
  creator: 'VibePortfolio',
  publisher: 'VibePortfolio',

  // Canonical URL
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  },

  // Open Graph
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: siteName,
    title: 'VibePortfolio - Showcase Your AI-Built Projects',
    description: siteDescription,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'VibePortfolio - The portfolio platform for AI-powered builders',
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'VibePortfolio - Showcase Your AI-Built Projects',
    description: siteDescription,
    images: ['/og-image.png'],
    creator: '@vibeportfolio',
  },

  // Favicon and icons (served from public folder)
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', type: 'image/png' },
    ],
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Verification (can add Google Search Console, etc. later)
  // verification: {
  //   google: 'your-google-verification-code',
  // },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f9fafb' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a14' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const isProd = process.env.NODE_ENV === 'production'

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} transition-colors duration-300`}>
        {/* Google Analytics - Only in production */}
        {isProd && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}

        <ThemeProvider>
          <Navbar />
          <main className="pt-16">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
