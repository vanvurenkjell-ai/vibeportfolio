import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'VibePortfolio',
    short_name: 'VibePortfolio',
    description: 'The portfolio platform for AI-powered builders. Ship your projects in minutes, track your journey, and grow your audience.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a14',
    theme_color: '#d946ef',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
