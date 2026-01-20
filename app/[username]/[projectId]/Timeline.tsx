'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { addProjectUpdate } from './actions'
import type { TimelineUpdate } from '@/lib/types/database'

type Props = {
  projectId: string
  updates: TimelineUpdate[]
  isOwner: boolean
}

export default function Timeline({ projectId, updates, isOwner }: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const MAX_CHARS = 500

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim() || isSubmitting) return

    setIsSubmitting(true)
    setError('')

    const result = await addProjectUpdate(projectId, content.trim())

    if (result.error) {
      setError(result.error)
      setIsSubmitting(false)
    } else {
      setContent('')
      setIsModalOpen(false)
      setIsSubmitting(false)
      setShowToast(true)
      setTimeout(() => setShowToast(false), 2500)
      router.refresh()
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

    if (diffHours < 1) {
      return 'Just now'
    } else if (diffHours < 24) {
      return `${diffHours}h ago`
    } else if (diffDays < 7) {
      return `${diffDays}d ago`
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
      })
    }
  }

  return (
    <>
      <section className="px-6 pb-16">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="w-8 h-1 bg-gradient-to-r from-cyber-500 to-neon-500 rounded-full" />
              Build Timeline
            </h2>

            {isOwner && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-vibe-500 hover:bg-vibe-600 text-white text-sm font-medium rounded-xl transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Update
              </button>
            )}
          </div>

          {/* Timeline */}
          {updates.length === 0 ? (
            <div className="text-center py-12 bg-white/[0.02] border border-white/10 rounded-2xl">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-gray-500">No updates yet</p>
              {isOwner && (
                <p className="text-gray-600 text-sm mt-1">
                  Share your build journey with the community
                </p>
              )}
            </div>
          ) : (
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-vibe-500/50 via-electric-500/30 to-transparent" />

              {/* Updates */}
              <div className="space-y-6">
                {updates.map((update, index) => (
                  <div key={update.id} className="relative pl-16">
                    {/* Dot */}
                    <div className={`absolute left-4 w-4 h-4 rounded-full border-2 ${
                      index === 0
                        ? 'bg-vibe-500 border-vibe-400 shadow-lg shadow-vibe-500/50'
                        : 'bg-gray-800 border-gray-600'
                    }`}>
                      {index === 0 && (
                        <span className="absolute inset-0 rounded-full bg-vibe-500 animate-ping opacity-50" />
                      )}
                    </div>

                    {/* Content */}
                    <div className={`bg-white/[0.03] border rounded-xl p-5 ${
                      index === 0 ? 'border-vibe-500/30' : 'border-white/10'
                    }`}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`text-sm font-medium ${
                          index === 0 ? 'text-vibe-400' : 'text-gray-500'
                        }`}>
                          {formatDate(update.created_at)}
                        </span>
                        {index === 0 && (
                          <span className="px-2 py-0.5 bg-vibe-500/20 text-vibe-300 text-xs font-medium rounded-full">
                            Latest
                          </span>
                        )}
                      </div>
                      <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                        {update.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Add Update Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />

          <div className="relative w-full max-w-lg bg-gray-900 border border-white/10 rounded-2xl shadow-2xl m-4">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h3 className="text-lg font-semibold text-white">Add Timeline Update</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  What's new with your project?
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value.slice(0, MAX_CHARS))}
                  placeholder="Share a milestone, feature update, or behind-the-scenes moment..."
                  rows={4}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-vibe-500 resize-none"
                  autoFocus
                />
                <div className="flex justify-between items-center mt-2">
                  <span className={`text-sm ${
                    content.length >= MAX_CHARS ? 'text-red-400' : 'text-gray-500'
                  }`}>
                    {content.length}/{MAX_CHARS}
                  </span>
                  {error && <span className="text-sm text-red-400">{error}</span>}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 bg-white/5 border border-white/10 text-gray-300 font-medium rounded-xl hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!content.trim() || isSubmitting}
                  className="flex-1 py-3 bg-vibe-500 hover:bg-vibe-600 disabled:bg-vibe-500/50 disabled:cursor-not-allowed text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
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
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Success Toast */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          showToast
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-3 px-5 py-3 bg-neon-500 text-white rounded-full shadow-lg shadow-neon-500/30">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="font-medium">Update posted!</span>
        </div>
      </div>
    </>
  )
}
