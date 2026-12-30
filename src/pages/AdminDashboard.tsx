
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  LogOut,
  Plus,
  Award,
  RefreshCw,
  Trash2,
  FolderKanban,
  Pencil,
} from 'lucide-react'

import { supabase } from '../lib/supabase'
import { checkAdminSession, signOutAdmin } from '../lib/auth'
import {
  getAdminAchievements,
  type AchievementWithImage,
} from '../lib/achievements'

import AchievementCard from '../components/AchievementCard'
import AnimatedButton from '../components/animations/AnimatedButton'
import Loader from '../components/animations/Loader'
import PageReveal from '../components/animations/PageReveal'
import AchievementForm from '../components/AchievementForm'
import ProjectForm from '../components/ProjectForm'
import { getAdminProjects } from '../lib/projects'
import type { ProjectWithImages } from '../types/project'

function AdminDashboard() {
  const navigate = useNavigate()

  const [achievements, setAchievements] = useState<AchievementWithImage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionLoading, setActionLoading] = useState<string | null>(null)
  const [showAchievementForm, setShowAchievementForm] = useState(false)

  const [projects, setProjects] = useState<ProjectWithImages[]>([])
  const [projectsLoading, setProjectsLoading] = useState(true)
  const [showProjectForm, setShowProjectForm] = useState(false)
  const [editingProject, setEditingProject] = useState<ProjectWithImages | undefined>()

  async function loadAchievements() {
    setLoading(true)
    setError('')

    try {
      const records = await getAdminAchievements()
      setAchievements(records)
    } catch {
      setError(
        'Unable to load achievements. Please check your connection and permissions.'
      )
    } finally {
      setLoading(false)
    }
  }

  async function loadProjects() {
    setProjectsLoading(true)

    try {
      const records = await getAdminProjects()
      setProjects(records)
    } catch (error) {
      console.error('Project loading error:', error)
      setError('Unable to load projects. Please check your connection and permissions.')
    } finally {
      setProjectsLoading(false)
    }
  }
  useEffect(() => {
    let active = true

    async function initialiseDashboard() {
      try {
        const authorised = await checkAdminSession()

        if (!active) return

        if (!authorised) {
          navigate('/admin/login', { replace: true })
          return
        }

        const [achievementRecords, projectRecords] = await Promise.all([
          getAdminAchievements(),
          getAdminProjects(),
        ])

        if (active) {
          setAchievements(achievementRecords)
          setProjects(projectRecords)
        }
      } catch {
        if (active) {
          setError('Unable to load the dashboard.')
        }
      } finally {
        if (active) {
          setLoading(false)
          setProjectsLoading(false)
        }
      }
    }

    initialiseDashboard()

    return () => {
      active = false
    }
  }, [navigate])

  async function togglePublish(achievement: AchievementWithImage) {
    setActionLoading(achievement.id)
    setError('')

    try {
      const { error: updateError } = await supabase
        .from('achievements')
        .update({
          is_published: !achievement.is_published,
          updated_at: new Date().toISOString(),
        })
        .eq('id', achievement.id)

      if (updateError) throw updateError

      await loadAchievements()
    } catch {
      setError('Unable to update the publication status.')
    } finally {
      setActionLoading(null)
    }
  }

  async function deleteAchievement(achievement: AchievementWithImage) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${achievement.title}"? This cannot be undone.`
    )

    if (!confirmed) return

    setActionLoading(achievement.id)
    setError('')

    try {
      const { error: deleteError } = await supabase
        .from('achievements')
        .delete()
        .eq('id', achievement.id)

      if (deleteError) throw deleteError

      if (achievement.image_path) {
        const { error: storageError } = await supabase
          .storage
          .from('certificate-images')
          .remove([achievement.image_path])

        if (storageError) {
          setError(
            'The achievement was deleted, but its image could not be removed.'
          )
        }
      }

      await loadAchievements()
    } catch {
      setError('Unable to delete this achievement.')
    } finally {
      setActionLoading(null)
    }
  }

  async function toggleProjectPublish(project: ProjectWithImages) {
    setActionLoading(project.id)
    setError('')

    try {
      const { error: updateError } = await supabase
        .from('projects')
        .update({ is_published: !project.is_published })
        .eq('id', project.id)

      if (updateError) throw updateError

      await loadProjects()
    } catch (error) {
      console.error('Project publication error:', error)
      setError('Unable to update this project publication status.')
    } finally {
      setActionLoading(null)
    }
  }

  async function deleteProject(project: ProjectWithImages) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.title}"? This cannot be undone.`
    )

    if (!confirmed) return

    setActionLoading(project.id)
    setError('')

    try {
      const { error: deleteError } = await supabase
        .from('projects')
        .delete()
        .eq('id', project.id)

      if (deleteError) throw deleteError

      if (project.screenshots.length > 0) {
        const { error: storageError } = await supabase
          .storage
          .from('project-images')
          .remove(project.screenshots)

        if (storageError) {
          setError('Project deleted, but some screenshot files could not be removed.')
        }
      }

      await loadProjects()
    } catch (error) {
      console.error('Project deletion error:', error)
      setError('Unable to delete this project.')
    } finally {
      setActionLoading(null)
    }
  }
  async function handleSignOut() {
    try {
      await signOutAdmin()
      navigate('/admin/login', { replace: true })
    } catch {
      setError('Unable to sign out. Please try again.')
    }
  }

  const publishedCount = achievements.filter(
    (item) => item.is_published
  ).length

  const draftCount = achievements.length - publishedCount

  return (
    <main className="min-h-screen bg-[#080808] px-5 py-10 text-white md:px-12">
      <div className="mx-auto max-w-7xl">

        <PageReveal>
          <header className="mb-12 flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.25em] text-neutral-500">
                SOBODE / ADMINISTRATION
              </p>

              <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
                Dashboard
              </h1>

              <p className="mt-2 text-sm text-neutral-400">
                Manage your portfolio achievements.
              </p>
            </div>

            <AnimatedButton
              variant="secondary"
              onClick={handleSignOut}
            >
              <LogOut size={16} />
              Sign out
            </AnimatedButton>
          </header>
        </PageReveal>

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-900 bg-red-950/30 p-4 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        <PageReveal delay={0.1}>
          <section className="mb-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-neutral-800 bg-[#111111] p-6 transition duration-300 hover:-translate-y-1 hover:border-neutral-600">
              <p className="text-sm text-neutral-400">Total achievements</p>
              <p className="mt-3 text-3xl font-semibold">
                {achievements.length}
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-800 bg-[#111111] p-6 transition duration-300 hover:-translate-y-1 hover:border-neutral-600">
              <p className="text-sm text-neutral-400">Published</p>
              <p className="mt-3 text-3xl font-semibold text-green-400">
                {publishedCount}
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-800 bg-[#111111] p-6 transition duration-300 hover:-translate-y-1 hover:border-neutral-600">
              <p className="text-sm text-neutral-400">Drafts</p>
              <p className="mt-3 text-3xl font-semibold text-yellow-400">
                {draftCount}
              </p>
            </div>
          </section>
        </PageReveal>

        <PageReveal delay={0.15}>
          <section>
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">
                  Your achievements
                </h2>

                <p className="mt-1 text-sm text-neutral-500">
                  Certificates stored in your Supabase database.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <AnimatedButton
                  variant="secondary"
                  onClick={loadAchievements}
                  disabled={loading}
                >
                  <RefreshCw
                    size={15}
                    className={loading ? 'animate-spin' : ''}
                  />
                  Refresh
                </AnimatedButton>

                <AnimatedButton
                  variant="primary"
                  onClick={() => setShowAchievementForm(true)}
                >
                  <Plus size={16} />
                  Add certificate
                </AnimatedButton>
              </div>
            </div>

            {loading ? (
              <Loader label="Loading your achievements..." />
            ) : achievements.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-neutral-700 px-6 py-20 text-center">
                <Award size={35} className="mx-auto text-neutral-500" />

                <h3 className="mt-5 text-lg font-medium">
                  No achievements yet
                </h3>

                <p className="mt-2 text-sm text-neutral-500">
                  Your certificates will appear here after you upload them.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className="transition duration-300"
                  >
                    <AchievementCard
                      achievement={achievement}
                      imageUrl={achievement.imageUrl}
                    />

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          achievement.is_published
                            ? 'bg-green-950 text-green-400'
                            : 'bg-yellow-950 text-yellow-400'
                        }`}
                      >
                        {achievement.is_published ? 'Published' : 'Draft'}
                      </span>

                      <div className="flex items-center gap-3">
                        <AnimatedButton
                          variant="secondary"
                          disabled={actionLoading === achievement.id}
                          onClick={() => togglePublish(achievement)}
                          className="rounded-lg px-3 py-2 text-xs"
                        >
                          {actionLoading === achievement.id
                            ? 'Please wait...'
                            : achievement.is_published
                              ? 'Unpublish'
                              : 'Publish'}
                        </AnimatedButton>

                        <AnimatedButton
                          variant="danger"
                          disabled={actionLoading === achievement.id}
                          onClick={() => deleteAchievement(achievement)}
                          aria-label={`Delete ${achievement.title}`}
                          className="rounded-lg px-3 py-2"
                        >
                          <Trash2 size={15} />
                        </AnimatedButton>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </PageReveal>

      </div>
        <PageReveal delay={0.2}>
          <section className="mt-20">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-3 text-xl font-semibold">
                  <FolderKanban size={21} />
                  Your analytics projects
                </h2>
                <p className="mt-1 text-sm text-neutral-500">
                  Manage your Excel, Power BI, SQL and Python case studies.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <AnimatedButton
                  variant="secondary"
                  onClick={loadProjects}
                  disabled={projectsLoading}
                >
                  <RefreshCw
                    size={15}
                    className={projectsLoading ? 'animate-spin' : ''}
                  />
                  Refresh projects
                </AnimatedButton>

                <AnimatedButton
                  variant="primary"
                  onClick={() => {
                    setEditingProject(undefined)
                    setShowProjectForm(true)
                  }}
                >
                  <Plus size={16} />
                  Add project
                </AnimatedButton>
              </div>
            </div>

            {projectsLoading ? (
              <Loader label="Loading your analytics projects..." />
            ) : projects.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-neutral-700 px-6 py-20 text-center">
                <FolderKanban size={35} className="mx-auto text-neutral-500" />
                <h3 className="mt-5 text-lg font-medium">No projects yet</h3>
                <p className="mt-2 text-sm text-neutral-500">
                  Add your first analytics project to get started.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="group overflow-hidden rounded-2xl border border-neutral-800 bg-[#111111] transition duration-300 hover:-translate-y-1 hover:border-neutral-600"
                  >
                    <div className="relative aspect-video overflow-hidden bg-neutral-900">
                      {project.imageUrls[0] ? (
                        <img
                          src={project.imageUrls[0]}
                          alt={`${project.title} screenshot`}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <FolderKanban
                            size={38}
                            className="text-neutral-700"
                          />
                        </div>
                      )}

                      <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/80 px-3 py-1 text-xs uppercase tracking-wider text-neutral-300">
                        {project.category}
                      </span>
                    </div>

                    <div className="p-5">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs ${
                            project.is_published
                              ? 'bg-green-950 text-green-400'
                              : 'bg-yellow-950 text-yellow-400'
                          }`}
                        >
                          {project.is_published ? 'Published' : 'Draft'}
                        </span>

                        <span className="text-xs capitalize text-neutral-500">
                          {project.progress_status.replace('-', ' ')}
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold">
                        {project.title}
                      </h3>

                      <p className="mt-1 text-sm text-neutral-500">
                        {project.subtitle || project.description}
                      </p>

                      <p className="mt-4 line-clamp-2 text-xs leading-6 text-neutral-400">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        <AnimatedButton
                          variant="secondary"
                          disabled={actionLoading === project.id}
                          onClick={() => {
                            setEditingProject(project)
                            setShowProjectForm(true)
                          }}
                          className="rounded-lg px-3 py-2 text-xs"
                        >
                          <Pencil size={13} />
                          Edit
                        </AnimatedButton>

                        <AnimatedButton
                          variant="secondary"
                          disabled={actionLoading === project.id}
                          onClick={() => toggleProjectPublish(project)}
                          className="rounded-lg px-3 py-2 text-xs"
                        >
                          {actionLoading === project.id
                            ? 'Please wait...'
                            : project.is_published
                              ? 'Unpublish'
                              : 'Publish'}
                        </AnimatedButton>

                        <AnimatedButton
                          variant="danger"
                          disabled={actionLoading === project.id}
                          onClick={() => deleteProject(project)}
                          aria-label={`Delete ${project.title}`}
                          className="rounded-lg px-3 py-2"
                        >
                          <Trash2 size={14} />
                        </AnimatedButton>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </PageReveal>
      {showAchievementForm && (
        <AchievementForm
          onClose={() => setShowAchievementForm(false)}
          onCreated={async () => {
            setShowAchievementForm(false)
            await loadAchievements()
          }}
        />
      )}
          {showProjectForm && (
        <ProjectForm
          project={editingProject}
          onClose={() => {
            setShowProjectForm(false)
            setEditingProject(undefined)
          }}
          onSaved={async () => {
            setShowProjectForm(false)
            setEditingProject(undefined)
            await loadProjects()
          }}
        />
      )}
    </main>
  )
}

export default AdminDashboard

















