import { createClient } from '@/lib/supabase-server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/dashboard'

  if (code) {
    const supabase = await createClient()

    const { data: authData, error: authError } = await supabase.auth.exchangeCodeForSession(code)

    if (!authError && authData.user) {
      const user = authData.user

      // Check if profile exists
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', user.id)
        .single()

      // If no profile, create one with GitHub data
      if (!existingProfile) {
        const githubUsername = user.user_metadata?.user_name || user.user_metadata?.preferred_username
        const fullName = user.user_metadata?.full_name || user.user_metadata?.name || ''
        const avatarUrl = user.user_metadata?.avatar_url || ''

        // Generate a unique username based on GitHub username
        let username = githubUsername || user.email?.split('@')[0] || 'user'
        username = username.toLowerCase().replace(/[^a-z0-9_]/g, '_')

        // Check if username exists, add random suffix if needed
        const { data: usernameExists } = await supabase
          .from('profiles')
          .select('id')
          .eq('username', username)
          .single()

        if (usernameExists) {
          username = `${username}_${Math.random().toString(36).substring(2, 6)}`
        }

        await supabase.from('profiles').insert({
          id: user.id,
          username,
          full_name: fullName,
          avatar_url: avatarUrl,
          github_handle: githubUsername || null,
        })
      }

      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // Return to login with error
  return NextResponse.redirect(`${origin}/login?error=auth_callback_error`)
}
