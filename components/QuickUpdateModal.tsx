'use client'

import { useState, useEffect } from 'react'
import { addTimelineUpdate } from '@/app/dashboard/actions'
import type { Project } from '@/lib/types/database'

type Props = {
  project: Project | null
  onClose: () => void
  onSuccess: () => void
}

export default function QuickUpdateModal({ project, onClose, onSuccess }: Props) {
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [showToast, setShowToast] = useState(false)

  const MAX_CHARS = 500

  useEffect(() => {
    if (!project) {
      setContent('')
      setError('')
    }
  }, [project])

  if (!project) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim() || isSubmitting) return

    setIsSubmitting(true)
    setError('')

    const result = await addTimelineUpdate(project.id, content.trim())

    if (result.error) {
      setError(result.error)
      setIsSubmitting(false)
    } else {
      setContent('')
      setIsSubmitting(false)
      setShowToast(true)
      setTimeout(() => {
        setShowToast(false)
        onSuccess()
        onClose()
      }, 1500)
    }
  }

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />

        <div className="relative w-full max-w-md bg-gray-900 border border-white/10 rounded-2xl shadow-2xl m-4">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-vibe-500/20 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-vibe-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-medium text-sm">Quick Update</p>
                <p className="text-gray-500 text-xs truncate max-w-[200px]">{project.title}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-5">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value.slice(0, MAX_CHARS))}
              placeholder="What's new with this project?"
              rows={3}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-vibe-500 resize-none text-sm"
              autoFocus
            />

            <div className="flex items-center justify-between mt-3">
              <span className={`text-xs ${content.length >= MAX_CHARS ? 'text-red-400' : 'text-gray-500'}`}>
                {content.length}/{MAX_CHARS}
              </span>
              {error && <span className="text-xs text-red-400">{error}</span>}
            </div>

            <button
              type="submit"
              disabled={!content.trim() || isSubmitting}
              className="w-full mt-4 py-2.5 bg-vibe-500 hover:bg-vibe-600 disabled:bg-vibe-500/50 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
            >
              {isSubmitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Posting...
                </>
              ) : (
                'Post Update'
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Success Toast */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] transition-all duration-300 ${
          showToast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-2 px-4 py-2.5 bg-neon-500 text-white rounded-full shadow-lg shadow-neon-500/30 text-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Update posted!
        </div>
      </div>
    </>
  )
}
