// Google Analytics tracking utilities

export const GA_MEASUREMENT_ID = 'G-3Z1SQB2PZJ'

// Check if we're in production
export const isProd = process.env.NODE_ENV === 'production'

// Page view tracking (automatically handled by gtag.js in layout)
export const pageview = (url: string) => {
  if (!isProd || typeof window === 'undefined') return
  
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: url,
  })
}

// Event tracking
type GtagEvent = {
  action: string
  category?: string
  label?: string
  value?: number
  [key: string]: any
}

export const event = ({ action, category, label, value, ...params }: GtagEvent) => {
  if (!isProd || typeof window === 'undefined') return
  
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
    ...params,
  })
}

// Waitlist signup tracking
export const trackWaitlistSignup = (email: string) => {
  if (!isProd) return
  
  // Extract domain from email for privacy (don't send full email)
  const domain = email.split('@')[1] || 'unknown'
  
  event({
    action: 'waitlist_signup',
    category: 'engagement',
    label: 'waitlist_form',
    email_domain: domain,
  })
}

// Extend Window type for gtag
declare global {
  interface Window {
    gtag: (
      command: 'config' | 'event' | 'js' | 'set',
      targetId: string | Date,
      config?: any
    ) => void
    dataLayer: any[]
  }
}
