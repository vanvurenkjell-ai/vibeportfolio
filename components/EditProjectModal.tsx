'use client'

import { useState, useRef, useTransition, useEffect } from 'react'
import { updateProject, addTimelineUpdate } from '@/app/dashboard/actions'
import { createClient } from '@/lib/supabase'
import type { Project, TimelineUpdate } from '@/lib/types/database'

const TECH_OPTIONS = [
  'Cursor',
  'Claude Sonnet',
  'Claude Opus',
  'Lovable',
  'Bolt',
  'v0',
  'Replit',
  'GitHub Copilot',
  'Windsurf',
  'Supabase',
  'Vercel',
  'Next.js',
  'React',
  'Tailwind',
  'Other',
]

type Props = {
  project: Project | null
  onClose: () => void
  onSuccess: () => void
}

export default function EditProjectModal({ project, onClose, onSuccess }: Props) {
  const [isPending, startTransition] = useTransition()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [selectedTech, setSelectedTech] = useState<string[]>([])
  const [builtInDays, setBuiltInDays] = useState<number | ''>('')
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [keepExistingImage, setKeepExistingImage] = useState(true)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [successMessage, setSuccessMessage] = useState('')
  const [updates, setUpdates] = useState<TimelineUpdate[]>([])
  const [newUpdate, setNewUpdate] = useState('')
  const [isAddingUpdate, setIsAddingUpdate] = useState(false)
  const [loadingUpdates, setLoadingUpdates] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const supabase = createClient()

  // Load project data and updates when modal opens
  useEffect(() => {
    if (project) {
      setSelectedTech(project.tech_stack || [])
      setBuiltInDays(project.built_in_days || '')
      setImagePreview(project.thumbnail_url)
      setKeepExistingImage(true)
      setErrors({})
      setSuccessMessage('')
      fetchUpdates()
    }
  }, [project])

  const fetchUpdates = async () => {
    if (!project) return
    setLoadingUpdates(true)
    const { data } = await supabase
      .from('project_updates')
      .select('*')
      .eq('project_id', project.id)
      .order('created_at', { ascending: false })
    setUpdates(data || [])
    setLoadingUpdates(false)
  }

  if (!project) return null

  const handleTechToggle = (tech: string) => {
    setSelectedTech((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    )
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (!file.type.startsWith('image/')) {
        setErrors((prev) => ({ ...prev, thumbnail: 'Please select an image file' }))
        return
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, thumbnail: 'Image must be less than 5MB' }))
        return
      }
      setErrors((prev) => ({ ...prev, thumbnail: '' }))
      setKeepExistingImage(false)
      const reader = new FileReader()
      reader.onload = (e) => setImagePreview(e.target?.result as string)
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setImagePreview(null)
    setKeepExistingImage(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const restoreOriginalImage = () => {
    setImagePreview(project.thumbnail_url)
    setKeepExistingImage(true)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const validateForm = (formData: FormData): boolean => {
    const newErrors: Record<string, string> = {}

    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const demoUrl = formData.get('demo_url') as string
    const githubUrl = formData.get('github_url') as string

    if (!title?.trim()) newErrors.title = 'Title is required'
    if (!description?.trim()) newErrors.description = 'Description is required'

    if (demoUrl && !isValidUrl(demoUrl)) {
      newErrors.demo_url = 'Please enter a valid URL'
    }
    if (githubUrl && !isValidUrl(githubUrl)) {
      newErrors.github_url = 'Please enter a valid URL'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const isValidUrl = (url: string): boolean => {
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    if (!validateForm(formData)) return

    // Add tech stack and built_in_days to form data
    formData.set('tech_stack', JSON.stringify(selectedTech))
    if (builtInDays !== '') {
      formData.set('built_in_days', builtInDays.toString())
    }
    formData.set('keep_existing_image', keepExistingImage.toString())
    formData.set('existing_thumbnail_url', project.thumbnail_url || '')

    setUploadProgress(10)

    startTransition(async () => {
      setUploadProgress(30)
      const result = await updateProject(project.id, formData)
      setUploadProgress(100)

      if (result.error) {
        setErrors({ submit: result.error })
        setUploadProgress(0)
      } else {
        setSuccessMessage('Project updated successfully!')
        setTimeout(() => {
          onSuccess()
          onClose()
        }, 1000)
      }
    })
  }

  const handleAddUpdate = async () => {
    if (!newUpdate.trim() || isAddingUpdate) return

    setIsAddingUpdate(true)
    const result = await addTimelineUpdate(project.id, newUpdate.trim())

    if (result.error) {
      setErrors((prev) => ({ ...prev, update: result.error }))
    } else {
      setNewUpdate('')
      fetchUpdates()
    }
    setIsAddingUpdate(false)
  }

  const handleClose = () => {
    setErrors({})
    setSuccessMessage('')
    setUploadProgress(0)
    setNewUpdate('')
    onClose()
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-gray-900 border border-white/10 rounded-2xl shadow-2xl m-4">
        {/* Header */}
        <div className="sticky top-0 bg-gray-900 border-b border-white/10 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="text-xl font-bold text-white">Edit Project</h2>
            <p className="text-sm text-gray-400 mt-0.5">{project.title}</p>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mx-6 mt-4 p-4 bg-neon-500/20 border border-neon-500/50 rounded-xl text-neon-400 text-center flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {successMessage}
          </div>
        )}

        {/* Form */}
        <form ref={formRef} onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Title <span className="text-vibe-400">*</span>
            </label>
            <input
              type="text"
              name="title"
              defaultValue={project.title}
              placeholder="My Awesome AI Project"
              className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-vibe-500 transition-all ${
                errors.title ? 'border-red-500' : 'border-white/10'
              }`}
            />
            {errors.title && <p className="mt-1 text-sm text-red-400">{errors.title}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description <span className="text-vibe-400">*</span>
            </label>
            <textarea
              name="description"
              rows={4}
              defaultValue={project.description}
              placeholder="Describe what your project does and how you built it with AI..."
              className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-vibe-500 transition-all resize-none ${
                errors.description ? 'border-red-500' : 'border-white/10'
              }`}
            />
            {errors.description && <p className="mt-1 text-sm text-red-400">{errors.description}</p>}
          </div>

          {/* URLs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Demo URL
              </label>
              <input
                type="url"
                name="demo_url"
                defaultValue={project.demo_url || ''}
                placeholder="https://myproject.com"
                className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-vibe-500 transition-all ${
                  errors.demo_url ? 'border-red-500' : 'border-white/10'
                }`}
              />
              {errors.demo_url && <p className="mt-1 text-sm text-red-400">{errors.demo_url}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                GitHub URL
              </label>
              <input
                type="url"
                name="github_url"
                defaultValue={project.github_url || ''}
                placeholder="https://github.com/user/repo"
                className={`w-full px-4 py-3 bg-white/5 border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-vibe-500 transition-all ${
                  errors.github_url ? 'border-red-500' : 'border-white/10'
                }`}
              />
              {errors.github_url && <p className="mt-1 text-sm text-red-400">{errors.github_url}</p>}
            </div>
          </div>

          {/* Thumbnail */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Thumbnail Image
            </label>
            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-xl border border-white/10"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  {!keepExistingImage && project.thumbnail_url && (
                    <button
                      type="button"
                      onClick={restoreOriginalImage}
                      className="p-2 bg-electric-500 rounded-lg text-white hover:bg-electric-600 transition-colors"
                      title="Restore original"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                      </svg>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={removeImage}
                    className="p-2 bg-red-500 rounded-lg text-white hover:bg-red-600 transition-colors"
                    title="Remove image"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                {keepExistingImage && project.thumbnail_url && (
                  <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-xs text-gray-300">
                    Current image
                  </div>
                )}
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-48 border-2 border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-vibe-500/50 transition-colors"
              >
                <svg className="w-10 h-10 text-gray-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-gray-500 text-sm">Click to upload image</p>
                <p className="text-gray-600 text-xs mt-1">PNG, JPG up to 5MB</p>
              </div>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-2 text-sm text-vibe-400 hover:text-vibe-300 transition-colors"
            >
              {imagePreview ? 'Change image' : 'Upload image'}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              name="thumbnail"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
            {errors.thumbnail && <p className="mt-1 text-sm text-red-400">{errors.thumbnail}</p>}
          </div>

          {/* Built in Days */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Built in Days
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setBuiltInDays((prev) => (prev === '' ? 1 : Math.max(1, prev - 1)))}
                className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg text-white hover:bg-white/10 transition-colors flex items-center justify-center"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <input
                type="number"
                value={builtInDays}
                onChange={(e) => setBuiltInDays(e.target.value === '' ? '' : Math.max(1, parseInt(e.target.value) || 1))}
                placeholder="—"
                min="1"
                className="w-20 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-center focus:outline-none focus:ring-2 focus:ring-vibe-500"
              />
              <button
                type="button"
                onClick={() => setBuiltInDays((prev) => (prev === '' ? 1 : prev + 1))}
                className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg text-white hover:bg-white/10 transition-colors flex items-center justify-center"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
              <span className="text-gray-500 text-sm">days</span>
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Tech Stack
            </label>
            <div className="flex flex-wrap gap-2">
              {TECH_OPTIONS.map((tech) => (
                <button
                  key={tech}
                  type="button"
                  onClick={() => handleTechToggle(tech)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    selectedTech.includes(tech)
                      ? 'bg-vibe-500 text-white'
                      : 'bg-white/5 text-gray-400 border border-white/10 hover:border-vibe-500/50'
                  }`}
                >
                  {selectedTech.includes(tech) && (
                    <span className="mr-1">✓</span>
                  )}
                  {tech}
                </button>
              ))}
            </div>
            {selectedTech.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="text-gray-500 text-sm">Selected:</span>
                {selectedTech.map((tech) => (
                  <span
                    key={tech}
                    onClick={() => handleTechToggle(tech)}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-vibe-500/20 text-vibe-300 rounded-md text-xs cursor-pointer hover:bg-vibe-500/30"
                  >
                    {tech}
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Upload Progress */}
          {uploadProgress > 0 && uploadProgress < 100 && (
            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-vibe-500 to-electric-500 transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          )}

          {/* Submit Error */}
          {errors.submit && (
            <p className="text-sm text-red-400 text-center">{errors.submit}</p>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-6 py-3 bg-white/5 border border-white/10 text-gray-300 font-medium rounded-xl hover:bg-white/10 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 px-6 py-3 bg-vibe-500 hover:bg-vibe-600 disabled:bg-vibe-500/50 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              {isPending ? (
                <>
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
        </form>

        {/* Update History Section */}
        <div className="border-t border-white/10 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <svg className="w-5 h-5 text-vibe-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Update History
            </h3>
            <span className="text-sm text-gray-500">{updates.length} updates</span>
          </div>

          {/* Add New Update */}
          <div className="mb-6">
            <div className="flex gap-3">
              <input
                type="text"
                value={newUpdate}
                onChange={(e) => setNewUpdate(e.target.value)}
                placeholder="Add a quick update..."
                maxLength={500}
                className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-vibe-500 text-sm"
                onKeyDown={(e) => e.key === 'Enter' && handleAddUpdate()}
              />
              <button
                type="button"
                onClick={handleAddUpdate}
                disabled={!newUpdate.trim() || isAddingUpdate}
                className="px-4 py-2.5 bg-electric-500 hover:bg-electric-600 disabled:bg-electric-500/50 text-white font-medium rounded-xl transition-colors text-sm flex items-center gap-2"
              >
                {isAddingUpdate ? (
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                )}
                Add
              </button>
            </div>
            {errors.update && <p className="mt-1 text-sm text-red-400">{errors.update}</p>}
          </div>

          {/* Updates Timeline */}
          {loadingUpdates ? (
            <div className="flex items-center justify-center py-8">
              <svg className="w-6 h-6 animate-spin text-vibe-400" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
          ) : updates.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <svg className="w-10 h-10 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm">No updates yet</p>
              <p className="text-xs mt-1">Add your first update above</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
              {updates.map((update, index) => (
                <div
                  key={update.id}
                  className="relative pl-6 pb-4 border-l-2 border-white/10 last:border-l-transparent"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-900 border-2 border-vibe-500" />

                  {/* Content */}
                  <div className="bg-white/[0.03] border border-white/5 rounded-lg p-3">
                    <p className="text-gray-300 text-sm">{update.content}</p>
                    <p className="text-gray-500 text-xs mt-2">
                      {formatDate(update.created_at)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
