'use server'

import { createClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'

export async function createProject(formData: FormData) {
  const supabase = await createClient()

  // Get current user
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    console.error('Auth error:', authError)
    return { error: 'You must be logged in to create a project' }
  }

  // Extract form data
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const demoUrl = formData.get('demo_url') as string
  const githubUrl = formData.get('github_url') as string
  const builtInDays = formData.get('built_in_days') as string
  const techStackJson = formData.get('tech_stack') as string
  const thumbnail = formData.get('thumbnail') as File | null

  // Validate required fields
  if (!title?.trim()) {
    return { error: 'Title is required' }
  }
  if (!description?.trim()) {
    return { error: 'Description is required' }
  }

  // Parse tech stack
  let techStack: string[] = []
  try {
    techStack = techStackJson ? JSON.parse(techStackJson) : []
  } catch {
    techStack = []
  }

  // Upload thumbnail if provided
  let thumbnailUrl: string | null = null

  if (thumbnail && thumbnail.size > 0 && thumbnail.name) {
    try {
      // Generate unique filename with timestamp and sanitized original name
      const timestamp = Date.now()
      const sanitizedName = thumbnail.name.replace(/[^a-zA-Z0-9.-]/g, '_')
      const fileName = `${user.id}/${timestamp}-${sanitizedName}`

      console.log('Uploading file:', {
        fileName,
        size: thumbnail.size,
        type: thumbnail.type,
      })

      // Convert File to ArrayBuffer for server-side upload
      const arrayBuffer = await thumbnail.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('project-thumbnails')
        .upload(fileName, buffer, {
          contentType: thumbnail.type,
          cacheControl: '3600',
          upsert: false,
        })

      if (uploadError) {
        console.error('Storage upload error:', {
          message: uploadError.message,
          name: uploadError.name,
          cause: uploadError.cause,
        })
        return {
          error: `Failed to upload image: ${uploadError.message}. Make sure the storage bucket exists and has proper permissions.`
        }
      }

      console.log('Upload successful:', uploadData)

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('project-thumbnails')
        .getPublicUrl(uploadData.path)

      thumbnailUrl = urlData.publicUrl
      console.log('Public URL:', thumbnailUrl)
    } catch (err) {
      console.error('File processing error:', err)
      return {
        error: `Failed to process image: ${err instanceof Error ? err.message : 'Unknown error'}`
      }
    }
  }

  // Create project
  const { data: project, error: insertError } = await supabase
    .from('projects')
    .insert({
      user_id: user.id,
      title: title.trim(),
      description: description.trim(),
      demo_url: demoUrl?.trim() || null,
      github_url: githubUrl?.trim() || null,
      thumbnail_url: thumbnailUrl,
      built_in_days: builtInDays ? parseInt(builtInDays) : null,
      tech_stack: techStack,
    })
    .select()
    .single()

  if (insertError) {
    console.error('Insert error:', insertError)
    return { error: 'Failed to create project. Please try again.' }
  }

  revalidatePath('/dashboard')

  return { success: true, project }
}

export async function updateProject(projectId: string, formData: FormData) {
  const supabase = await createClient()

  // Get current user
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    console.error('Auth error:', authError)
    return { error: 'You must be logged in to update a project' }
  }

  // Get the project to verify ownership
  const { data: existingProject } = await supabase
    .from('projects')
    .select('user_id, thumbnail_url')
    .eq('id', projectId)
    .single()

  if (!existingProject) {
    return { error: 'Project not found' }
  }

  if (existingProject.user_id !== user.id) {
    return { error: 'You can only edit your own projects' }
  }

  // Extract form data
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const demoUrl = formData.get('demo_url') as string
  const githubUrl = formData.get('github_url') as string
  const builtInDays = formData.get('built_in_days') as string
  const techStackJson = formData.get('tech_stack') as string
  const thumbnail = formData.get('thumbnail') as File | null
  const keepExistingImage = formData.get('keep_existing_image') === 'true'
  const existingThumbnailUrl = formData.get('existing_thumbnail_url') as string

  // Validate required fields
  if (!title?.trim()) {
    return { error: 'Title is required' }
  }
  if (!description?.trim()) {
    return { error: 'Description is required' }
  }

  // Parse tech stack
  let techStack: string[] = []
  try {
    techStack = techStackJson ? JSON.parse(techStackJson) : []
  } catch {
    techStack = []
  }

  // Handle thumbnail
  let thumbnailUrl: string | null = null

  if (keepExistingImage) {
    // Keep the existing thumbnail
    thumbnailUrl = existingProject.thumbnail_url
  } else if (thumbnail && thumbnail.size > 0 && thumbnail.name) {
    // Upload new thumbnail
    try {
      const timestamp = Date.now()
      const sanitizedName = thumbnail.name.replace(/[^a-zA-Z0-9.-]/g, '_')
      const fileName = `${user.id}/${timestamp}-${sanitizedName}`

      console.log('Uploading new thumbnail:', {
        fileName,
        size: thumbnail.size,
        type: thumbnail.type,
      })

      const arrayBuffer = await thumbnail.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('project-thumbnails')
        .upload(fileName, buffer, {
          contentType: thumbnail.type,
          cacheControl: '3600',
          upsert: false,
        })

      if (uploadError) {
        console.error('Storage upload error:', uploadError)
        return {
          error: `Failed to upload image: ${uploadError.message}`
        }
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('project-thumbnails')
        .getPublicUrl(uploadData.path)

      thumbnailUrl = urlData.publicUrl

      // Delete old thumbnail if it exists and is different
      if (existingProject.thumbnail_url) {
        const oldPath = existingProject.thumbnail_url.split('/project-thumbnails/')[1]
        if (oldPath) {
          console.log('Deleting old thumbnail:', oldPath)
          await supabase.storage.from('project-thumbnails').remove([oldPath])
        }
      }
    } catch (err) {
      console.error('File processing error:', err)
      return {
        error: `Failed to process image: ${err instanceof Error ? err.message : 'Unknown error'}`
      }
    }
  } else {
    // User removed the image (thumbnailUrl stays null)
    // Delete old thumbnail if it existed
    if (existingProject.thumbnail_url) {
      const oldPath = existingProject.thumbnail_url.split('/project-thumbnails/')[1]
      if (oldPath) {
        console.log('Deleting removed thumbnail:', oldPath)
        await supabase.storage.from('project-thumbnails').remove([oldPath])
      }
    }
  }

  // Update project
  const { data: project, error: updateError } = await supabase
    .from('projects')
    .update({
      title: title.trim(),
      description: description.trim(),
      demo_url: demoUrl?.trim() || null,
      github_url: githubUrl?.trim() || null,
      thumbnail_url: thumbnailUrl,
      built_in_days: builtInDays ? parseInt(builtInDays) : null,
      tech_stack: techStack,
      updated_at: new Date().toISOString(),
    })
    .eq('id', projectId)
    .select()
    .single()

  if (updateError) {
    console.error('Update error:', updateError)
    return { error: 'Failed to update project. Please try again.' }
  }

  revalidatePath('/dashboard')
  revalidatePath(`/[username]`)
  revalidatePath(`/[username]/[projectId]`)

  return { success: true, project }
}

export async function deleteProject(projectId: string) {
  const supabase = await createClient()

  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return { error: 'You must be logged in to delete a project' }
  }

  // Get the project to check ownership and get thumbnail path
  const { data: project } = await supabase
    .from('projects')
    .select('thumbnail_url, user_id')
    .eq('id', projectId)
    .single()

  if (!project) {
    return { error: 'Project not found' }
  }

  if (project.user_id !== user.id) {
    return { error: 'You can only delete your own projects' }
  }

  // Delete thumbnail from storage if exists
  if (project.thumbnail_url) {
    const path = project.thumbnail_url.split('/project-thumbnails/')[1]
    if (path) {
      await supabase.storage.from('project-thumbnails').remove([path])
    }
  }

  // Delete project
  const { error: deleteError } = await supabase
    .from('projects')
    .delete()
    .eq('id', projectId)

  if (deleteError) {
    console.error('Delete error:', deleteError)
    return { error: 'Failed to delete project' }
  }

  revalidatePath('/dashboard')

  return { success: true }
}

export async function addTimelineUpdate(projectId: string, content: string) {
  const supabase = await createClient()

  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return { error: 'You must be logged in' }
  }

  // Verify user owns the project
  const { data: project } = await supabase
    .from('projects')
    .select('user_id')
    .eq('id', projectId)
    .single()

  if (!project || project.user_id !== user.id) {
    return { error: 'Project not found' }
  }

  if (!content.trim() || content.length > 500) {
    return { error: 'Invalid content' }
  }

  const { error: insertError } = await supabase
    .from('project_updates')
    .insert({
      project_id: projectId,
      user_id: user.id,
      content: content.trim(),
    })

  if (insertError) {
    console.error('Insert error:', insertError)
    return { error: 'Failed to post update' }
  }

  revalidatePath('/dashboard')

  return { success: true }
}
