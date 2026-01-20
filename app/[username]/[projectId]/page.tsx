import { createClient } from '@/lib/supabase-server'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { incrementViewCount } from './actions'
import ShareButton from './ShareButton'
import Timeline from './Timeline'

type Props = {
  params: Promise<{ username: string; projectId: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username, projectId } = await params
  const supabase = await createClient()

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, username')
    .eq('username', username)
    .single()

  if (!profile) {
    return { title: 'Project Not Found | VibePortfolio' }
  }

  const { data: project } = await supabase
    .from('projects')
    .select('title, description')
    .eq('id', projectId)
    .single()

  if (!project) {
    return { title: 'Project Not Found | VibePortfolio' }
  }

  const name = profile.full_name || profile.username
  const description = project.description.slice(0, 160)

  return {
    title: `${project.title} by ${name} | VibePortfolio`,
    description,
    openGraph: {
      title: `${project.title} by ${name} | VibePortfolio`,
      description,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} by ${name}`,
      description,
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { username, projectId } = await params
  const supabase = await createClient()

  // Fetch profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('username', username)
    .single()

  if (!profile) {
    notFound()
  }

  // Fetch project
  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('id', projectId)
    .eq('user_id', profile.id)
    .single()

  if (!project) {
    notFound()
  }

  // Fetch timeline updates
  const { data: updates } = await supabase
    .from('project_updates')
    .select('*')
    .eq('project_id', projectId)
    .order('created_at', { ascending: false })

  // Check if current user is the project owner
  const { data: { user } } = await supabase.auth.getUser()
  const isOwner = user?.id === profile.id

  // Increment view count (fire and forget)
  incrementViewCount(projectId)

  return (
    <div className="min-h-screen">
      {/* Breadcrumbs */}
      <nav className="border-b border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link href="/" className="text-gray-500 hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li className="text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li>
              <Link href={`/${username}`} className="text-gray-500 hover:text-white transition-colors">
                @{username}
              </Link>
            </li>
            <li className="text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li className="text-white font-medium truncate max-w-[200px]">
              {project.title}
            </li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative py-16 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-vibe-500/15 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-electric-500/15 rounded-full blur-[80px]" />
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Title & Author */}
          <div className="mb-10">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-base">
              {/* Author */}
              <Link
                href={`/${username}`}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              >
                {profile.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt={profile.username}
                    className="w-8 h-8 rounded-full ring-2 ring-white/10"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-vibe-500 to-electric-500 flex items-center justify-center text-white text-sm font-bold">
                    {(profile.full_name || profile.username).charAt(0).toUpperCase()}
                  </div>
                )}
                <span>
                  Built by <span className="text-vibe-400">@{username}</span>
                </span>
              </Link>

              {/* Built in days */}
              {project.built_in_days && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neon-500/20 text-neon-400 text-sm font-medium rounded-full border border-neon-500/30">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Built in {project.built_in_days} day{project.built_in_days !== 1 ? 's' : ''}
                </span>
              )}

              {/* View count */}
              <span className="inline-flex items-center gap-1.5 text-gray-500 text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {(project.view_count || 0) + 1} views
              </span>
            </div>

            {/* Tech Stack */}
            {project.tech_stack && project.tech_stack.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {project.tech_stack.map((tech: string) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-vibe-500/15 text-vibe-300 text-sm font-medium rounded-lg border border-vibe-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left Column - Demo/Thumbnail (60%) */}
            <div className="lg:col-span-3">
              {project.demo_url ? (
                <div className="space-y-3">
                  {/* Open in new tab button */}
                  <div className="flex justify-end">
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg text-sm text-gray-300 hover:text-white transition-all"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      Open in new tab
                    </a>
                  </div>

                  {/* Iframe */}
                  <div className="relative bg-gray-900 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                    <div className="aspect-video">
                      <iframe
                        src={project.demo_url}
                        className="w-full h-full"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                        allow="fullscreen"
                        title={`${project.title} Demo`}
                      />
                    </div>
                  </div>

                  <p className="text-gray-500 text-xs text-center">
                    Live demo embedded from {new URL(project.demo_url).hostname}
                  </p>
                </div>
              ) : project.thumbnail_url ? (
                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                  <img
                    src={project.thumbnail_url}
                    alt={project.title}
                    className="w-full h-auto"
                  />
                </div>
              ) : (
                <div className="aspect-video bg-gradient-to-br from-vibe-500/20 via-electric-500/15 to-cyber-500/20 rounded-2xl border border-white/10 flex items-center justify-center">
                  <span className="text-8xl opacity-30">🚀</span>
                </div>
              )}
            </div>

            {/* Right Column - Info (40%) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Description */}
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-vibe-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                  </svg>
                  About this project
                </h2>
                <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">
                  {project.description}
                </p>
              </div>

              {/* Actions */}
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 space-y-3">
                {project.demo_url && (
                  <a
                    href={project.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-vibe-500 hover:bg-vibe-600 text-white font-medium rounded-xl transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    View Live Demo
                  </a>
                )}

                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-white/10 hover:bg-white/20 border border-white/10 text-white font-medium rounded-xl transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    View on GitHub
                  </a>
                )}

                <Link
                  href={`/${username}`}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white font-medium rounded-xl transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  View Full Portfolio
                </Link>

                <ShareButton />
              </div>

              {/* Featured badge */}
              {project.is_featured && (
                <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-amber-300 font-semibold">Featured Project</p>
                    <p className="text-amber-200/60 text-sm">Highlighted by the creator</p>
                  </div>
                </div>
              )}

              {/* Timestamps */}
              <div className="text-gray-500 text-sm space-y-1">
                <p>
                  Created {new Date(project.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
                {project.updated_at !== project.created_at && (
                  <p>
                    Updated {new Date(project.updated_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <Timeline
        projectId={projectId}
        updates={updates || []}
        isOwner={isOwner}
      />

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 mt-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="text-gradient font-bold text-lg">
            VibePortfolio
          </Link>
          <p className="text-gray-500 text-sm">
            Showcase your vibe-coded projects to the world
          </p>
        </div>
      </footer>
    </div>
  )
}
