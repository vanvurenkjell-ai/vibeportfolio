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
  try {
    // Validate email format
    if (!email || !email.trim()) {
      return { error: 'Email is required' }
    }

    const normalizedEmail = email.toLowerCase().trim()

    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return { error: 'Please enter a valid email address' }
    }

    // Check environment variables
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      console.error('Missing Supabase environment variables')
      return { error: 'Service configuration error. Please contact support.' }
    }

    const supabase = await createClient()

    // Check if email already exists
    const { data: existing, error: selectError } = await supabase
      .from('waitlist')
      .select('id')
      .eq('email', normalizedEmail)
      .single()

    // Handle select error (but not PGRST116 which means no rows found)
    if (selectError && selectError.code !== 'PGRST116') {
      console.error('Waitlist select error:', {
        code: selectError.code,
        message: selectError.message,
        details: selectError.details,
        hint: selectError.hint,
      })
      return { error: 'Unable to check waitlist status. Please try again.' }
    }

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
      console.error('Waitlist insert error:', {
        code: insertError.code,
        message: insertError.message,
        details: insertError.details,
        hint: insertError.hint,
      })
      
      // Handle unique constraint violation (race condition)
      if (insertError.code === '23505') {
        const count = await getWaitlistCount()
        return { alreadyOnList: true, count }
      }
      
      // Provide more specific error messages
      if (insertError.message.includes('permission')) {
        return { error: 'Database permission error. Please contact support.' }
      }
      if (insertError.message.includes('relation') || insertError.message.includes('does not exist')) {
        return { error: 'Database table not found. Please contact support.' }
      }
      
      return { error: 'Unable to join waitlist. Please try again or contact support.' }
    }

    // Get updated count after successful insert
    const count = await getWaitlistCount()
    
    // Return email for client-side tracking (will only send domain to GA)
    return { success: true, count, email: normalizedEmail }
  } catch (error) {
    console.error('Unexpected error in joinWaitlist:', error)
    return { error: 'An unexpected error occurred. Please try again.' }
  }
}

export async function getWaitlistCount(): Promise<number> {
  try {
    const supabase = await createClient()

    const { count, error } = await supabase
      .from('waitlist')
      .select('*', { count: 'exact', head: true })

    if (error) {
      console.error('Waitlist count error:', {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      })
      return 0
    }

    return count || 0
  } catch (error) {
    console.error('Unexpected error in getWaitlistCount:', error)
    return 0
  }
}
