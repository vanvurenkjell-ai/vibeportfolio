'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import CreateProjectModal from './CreateProjectModal'
import EditProjectModal from './EditProjectModal'
import type { Profile, Project } from '@/lib/types/database'

type Props = {
  profile: Profile | null
  projects: Project[]
  email: string
}

export default function DashboardContent({ profile, projects, email }: Props) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const router = useRouter()

  const handleSuccess = () => {
    router.refresh()
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {/* Profile Card */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Your Profile</h2>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-4">
              {profile?.avatar_url && (
                <img
                  src={profile.avatar_url}
                  alt={profile.username}
                  className="w-16 h-16 rounded-full"
                />
              )}
              <div>
                <p className="text-white font-medium">@{profile?.username}</p>
                <p className="text-gray-400">{email}</p>
              </div>
            </div>
            {profile?.github_handle && (
              <p className="text-gray-400">
                GitHub: <span className="text-cyber-400">@{profile.github_handle}</span>
              </p>
            )}
          </div>
        </div>

        {/* Projects Summary Card */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Your Projects</h2>
          <button
                onClick={() => setIsCreateModalOpen(true)}
                className="bg-vibe-500 hover:bg-vibe-600 text-white font-medium py-2.5 px-5 rounded-xl text-sm transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add New Project
              </button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-white mb-6">All Projects</h2>
        {projects.length === 0 ? (
          <div className="bg-white/[0.02] border border-dashed border-white/10 rounded-2xl p-12 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-vibe-500/20 to-electric-500/20 flex items-center justify-center">
              <svg className="w-10 h-10 text-vibe-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No projects yet</h3>
            <p className="text-gray-400 mb-6 max-w-sm mx-auto">
              Start showcasing your vibe-coded creations. Add your first project and share it with the world.
            </p>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-vibe-500 hover:bg-vibe-600 text-white font-medium rounded-xl transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Your First Project
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onEdit={() => setEditingProject(project)}
              />
            ))}
          </div>
        )}
      </div>

      <CreateProjectModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={handleSuccess}
      />

      <EditProjectModal
        project={editingProject}
        onClose={() => setEditingProject(null)}
        onSuccess={handleSuccess}
      />
    </>
  )
}

function ProjectCard({
  project,
  onEdit,
}: {
  project: Project
  onEdit: () => void
}) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-vibe-500/50 transition-colors group relative">
      {/* Edit Button */}
      <button
        onClick={onEdit}
        className="absolute top-3 right-3 z-10 p-2 bg-black/60 hover:bg-vibe-500 backdrop-blur-sm rounded-lg text-gray-300 hover:text-white transition-all opacity-0 group-hover:opacity-100"
        title="Edit project"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      </button>

      {project.thumbnail_url ? (
        <img
          src={project.thumbnail_url}
          alt={project.title}
          className="w-full h-40 object-cover"
        />
      ) : (
        <div className="w-full h-40 bg-gradient-to-br from-vibe-500/20 to-electric-500/20 flex items-center justify-center">
          <span className="text-4xl">🚀</span>
        </div>
      )}
      <div className="p-4">
        <h3 className="text-white font-semibold mb-1 group-hover:text-vibe-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm line-clamp-2 mb-3">
          {project.description}
        </p>

        {/* Tech Stack */}
        {project.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {project.tech_stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 bg-vibe-500/20 text-vibe-300 rounded text-xs"
              >
                {tech}
              </span>
            ))}
            {project.tech_stack.length > 3 && (
              <span className="px-2 py-0.5 bg-white/10 text-gray-400 rounded text-xs">
                +{project.tech_stack.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-gray-500">
          {project.built_in_days && (
            <span className="flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {project.built_in_days} day{project.built_in_days !== 1 ? 's' : ''}
            </span>
          )}
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            {project.view_count}
          </span>
        </div>

        {/* Links */}
        <div className="flex gap-2 mt-4">
          {project.demo_url && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2 bg-vibe-500 hover:bg-vibe-600 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Demo
            </a>
          )}
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-lg transition-colors"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
