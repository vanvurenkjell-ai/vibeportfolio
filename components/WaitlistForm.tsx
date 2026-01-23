'use client'

import { useState, useTransition, useEffect } from 'react'
import { joinWaitlist, getWaitlistCount } from '@/app/actions/waitlist'
import { trackWaitlistSignup } from '@/lib/analytics'

// Client-side email validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Props = {
  variant?: 'hero' | 'inline' | 'modal'
  initialCount?: number
}

type FormStatus = 'idle' | 'success' | 'alreadyOnList' | 'error'

export default function WaitlistForm({ variant = 'hero', initialCount = 0 }: Props) {
  const [email, setEmail] = useState('')
  const [isPending, startTransition] = useTransition()
  const [status, setStatus] = useState<FormStatus>('idle')
  const [message, setMessage] = useState('')
  const [count, setCount] = useState(initialCount)
  const [validationError, setValidationError] = useState('')
  const [isLoadingCount, setIsLoadingCount] = useState(initialCount === 0)

  // Fetch initial count on mount if not provided
  useEffect(() => {
    if (initialCount === 0) {
      setIsLoadingCount(true)
      getWaitlistCount()
        .then(setCount)
        .finally(() => setIsLoadingCount(false))
    }
  }, [initialCount])

  const validateEmail = (value: string): string => {
    if (!value.trim()) {
      return 'Email is required'
    }
    if (!EMAIL_REGEX.test(value.trim())) {
      return 'Please enter a valid email address'
    }
    return ''
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setEmail(value)

    // Clear validation error when user starts typing
    if (validationError) {
      setValidationError('')
    }

    // Clear error status when user modifies input
    if (status === 'error') {
      setStatus('idle')
      setMessage('')
    }
  }

  const handleBlur = () => {
    if (email.trim()) {
      const error = validateEmail(email)
      setValidationError(error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Client-side validation
    const error = validateEmail(email)
    if (error) {
      setValidationError(error)
      return
    }

    startTransition(async () => {
      const result = await joinWaitlist(email)

      if (result.error) {
        setStatus('error')
        setMessage(result.error)
      } else if (result.alreadyOnList) {
        setStatus('alreadyOnList')
        setMessage("You're already on the waitlist!")
        if (result.count) setCount(result.count)
        setEmail('')
      } else if (result.success) {
        setStatus('success')
        setMessage("You're on the list!")
        if (result.count) setCount(result.count)
        
        // Track successful signup in Google Analytics
        if (result.email) {
          trackWaitlistSignup(result.email)
        }
        
        setEmail('')
      }
    })
  }

  // Success state - new signup
  if (status === 'success') {
    return (
      <div className={`${variant === 'hero' ? 'max-w-md w-full' : ''}`}>
        <div className="relative overflow-hidden bg-gradient-to-br from-neon-500/20 to-emerald-500/20 border border-neon-500/30 rounded-2xl p-6">
          {/* Animated background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-neon-500/10 to-emerald-500/10 animate-pulse" />

          <div className="relative flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-500 to-emerald-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-neon-500/30">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-lg flex items-center gap-2">
                <span>🎉</span> {message}
              </p>
              <p className="text-neon-400/80 text-sm mt-1">
                We'll notify you when we launch. Check your inbox for updates!
              </p>
              {count > 0 && (
                <p className="text-gray-400 text-sm mt-3 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 rounded-full">
                    <span className="w-2 h-2 bg-neon-500 rounded-full animate-pulse" />
                    <span className="font-medium text-white">{count}</span> builders waiting
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Already on list state - friendly message
  if (status === 'alreadyOnList') {
    return (
      <div className={`${variant === 'hero' ? 'max-w-md w-full' : ''}`}>
        <div className="relative overflow-hidden bg-gradient-to-br from-vibe-500/20 to-electric-500/20 border border-vibe-500/30 rounded-2xl p-6">
          <div className="relative flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-vibe-500 to-electric-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-vibe-500/30">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-lg flex items-center gap-2">
                <span>💜</span> {message}
              </p>
              <p className="text-vibe-400/80 text-sm mt-1">
                We'll email you as soon as we launch. Stay tuned!
              </p>
              {count > 0 && (
                <p className="text-gray-400 text-sm mt-3 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 rounded-full">
                    <span className="w-2 h-2 bg-vibe-500 rounded-full animate-pulse" />
                    <span className="font-medium text-white">{count}</span> builders waiting
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const hasError = validationError || (status === 'error' && message)
  const errorMessage = validationError || message

  return (
    <div className={`${variant === 'hero' ? 'max-w-md w-full' : ''}`}>
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              onBlur={handleBlur}
              placeholder="Enter your email"
              aria-label="Email address"
              aria-invalid={!!hasError}
              aria-describedby={hasError ? 'email-error' : undefined}
              className={`w-full px-5 py-4 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 transition-all ${
                hasError
                  ? 'border-red-500 focus:ring-red-500/50'
                  : 'border-white/10 focus:ring-vibe-500 focus:border-vibe-500/50'
              }`}
              disabled={isPending}
            />
            {hasError && (
              <p id="email-error" className="absolute -bottom-6 left-0 text-sm text-red-400 flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {errorMessage}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={isPending || !email.trim()}
            className="px-8 py-4 bg-gradient-to-r from-vibe-500 to-electric-500 hover:from-vibe-600 hover:to-electric-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-vibe-500/25 flex items-center justify-center gap-2 whitespace-nowrap min-w-[160px]"
          >
            {isPending ? (
              <>
                <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Joining...
              </>
            ) : (
              <>
                Join Waitlist
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Trust disclaimer */}
      <p className="mt-3 flex items-center justify-center sm:justify-start gap-1.5 text-xs text-gray-500">
        <svg className="w-3.5 h-3.5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
        </svg>
        We&apos;ll never spam you.
      </p>

      {/* Waitlist count indicator */}
      {status === 'idle' && (
        <div className="mt-4 flex items-center justify-center sm:justify-start">
          {isLoadingCount ? (
            // Skeleton loader
            <span className="inline-flex items-center gap-2 text-sm text-gray-400">
              <span className="flex -space-x-1.5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-5 h-5 rounded-full bg-white/10 border-2 border-gray-900 animate-pulse"
                    style={{ zIndex: 3 - i }}
                  />
                ))}
              </span>
              <span className="h-4 w-32 bg-white/10 rounded animate-pulse" />
            </span>
          ) : count > 0 ? (
            <span className="inline-flex items-center gap-2 text-sm text-gray-400">
              <span className="flex -space-x-1.5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-5 h-5 rounded-full bg-gradient-to-br from-vibe-400 to-electric-500 border-2 border-gray-900"
                    style={{ zIndex: 3 - i }}
                  />
                ))}
              </span>
              Join <span className="text-white font-semibold">{count}</span> builders on the waitlist
            </span>
          ) : null}
        </div>
      )}
    </div>
  )
}
