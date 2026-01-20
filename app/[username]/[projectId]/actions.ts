'use server'

import { createClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'

export async function addProjectUpdate(projectId: string, content: string) {
  const supabase = await createClient()

  // Get current user
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return { error: 'You must be logged in to add updates' }
  }

  // Verify user owns the project
  const { data: project } = await supabase
    .from('projects')
    .select('user_id')
    .eq('id', projectId)
    .single()

  if (!project) {
    return { error: 'Project not found' }
  }

  if (project.user_id !== user.id) {
    return { error: 'You can only add updates to your own projects' }
  }

  // Validate content
  if (!content.trim()) {
    return { error: 'Update content is required' }
  }

  if (content.length > 500) {
    return { error: 'Update must be 500 characters or less' }
  }

  // Insert update
  const { data: update, error: insertError } = await supabase
    .from('project_updates')
    .insert({
      project_id: projectId,
      user_id: user.id,
      content: content.trim(),
    })
    .select()
    .single()

  if (insertError) {
    console.error('Insert error:', insertError)
    return { error: 'Failed to add update. Please try again.' }
  }

  revalidatePath(`/[username]/${projectId}`)

  return { success: true, update }
}

export async function incrementViewCount(projectId: string) {
  try {
    const supabase = await createClient()

    // Try using the RPC function first
    const { error: rpcError } = await supabase.rpc('increment_view_count', {
      project_id: projectId,
    })

    if (rpcError) {
      // Fallback: fetch current count and increment manually
      const { data: project } = await supabase
        .from('projects')
        .select('view_count')
        .eq('id', projectId)
        .single()

      if (project) {
        await supabase
          .from('projects')
          .update({ view_count: (project.view_count || 0) + 1 })
          .eq('id', projectId)
      }
    }
  } catch (error) {
    // Silently fail - view count is not critical
    console.error('Failed to increment view count:', error)
  }
}
