'use server'

import { createClient } from '@/lib/supabase-server'

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type WaitlistResult = {
  success?: boolean
  alreadyOnList?: boolean
  error?: string
  count?: number
  email?: string
}

export async function joinWaitlist(email: string): Promise<WaitlistResult> {
  // Validate email format
  if (!email || !email.trim()) {
    return { error: 'Email is required' }
  }

  const normalizedEmail = email.toLowerCase().trim()

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    return { error: 'Please enter a valid email address' }
  }

  const supabase = await createClient()

  // Check if email already exists
  const { data: existing } = await supabase
    .from('waitlist')
    .select('id')
    .eq('email', normalizedEmail)
    .single()

  if (existing) {
    // Return as "already on list" (not an error - friendly message)
    const count = await getWaitlistCount()
    return { alreadyOnList: true, count }
  }

  // Insert new email
  const { error: insertError } = await supabase
    .from('waitlist')
    .insert({ email: normalizedEmail })

  if (insertError) {
    console.error('Waitlist insert error:', insertError)
    // Handle unique constraint violation (race condition)
    if (insertError.code === '23505') {
      const count = await getWaitlistCount()
      return { alreadyOnList: true, count }
    }
    return { error: 'Something went wrong. Please try again.' }
  }

  // Get updated count after successful insert
  const count = await getWaitlistCount()
  
  // Return email for client-side tracking (will only send domain to GA)
  return { success: true, count, email: normalizedEmail }
}

export async function getWaitlistCount(): Promise<number> {
  const supabase = await createClient()

  const { count, error } = await supabase
    .from('waitlist')
    .select('*', { count: 'exact', head: true })

  if (error) {
    console.error('Waitlist count error:', error)
    return 0
  }

  return count || 0
}
