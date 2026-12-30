import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, AlertCircle, RefreshCw } from 'lucide-react'
import { motion } from 'motion/react'

import { categories } from '../data/categories'
import { getPublishedProjects } from '../lib/projects'
import type { ProjectWithImages } from '../types/project'

export default function CategoryPage() {
  const { category } = useParams()

  const selectedCategory = categories.find(
    (item) => item.id === category
  )

  const [projects, setProjects] = useState<ProjectWithImages[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadProjects() {
      setLoading(true)
      setError('')

      try {
        const records = await getPublishedProjects()

        if (active) {
          setProjects(
            records.filter((project) => project.category === category)
          )
        }
      } catch (err) {
        console.error('Category project loading error:', err)

        if (active) {
          setError('Unable to load projects. Please try again.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadProjects()

    return () => {
      active = false
    }
  }, [category])

  if (!selectedCategory) {
    return (
      <section className="min-h-screen bg-[#080808] px-8 py-40 text-center text-white">
        <h1 className="text-3xl font-semibold">Category not found</h1>
        <Link to="/" className="mt-6 inline-block text-neutral-400 transition hover:text-white">
          Return home
        </Link>
      </section>
    )
  }

  return (
    <section className="min-h-screen bg-[#080808] px-6 pb-24 pt-36 text-white md:px-16">
      <div className="mx-auto max-w-7xl">

        <Link
          to="/#projects"
          className="mb-12 inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to categories
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 text-xs tracking-[0.35em] text-neutral-500">
            PROJECT COLLECTION
          </p>

          <h1 className="text-5xl font-semibold md:text-7xl">
            {selectedCategory.shortName}
            <span style={{ color: selectedCategory.color }}>.</span>
          </h1>

          <p className="mt-5 max-w-xl text-neutral-400">
            {selectedCategory.description}
          </p>
        </motion.div>

        <div className="mt-16 border-t border-white/10 pt-10">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-xl font-medium">My Projects</h2>

            <span className="text-xs tracking-wider text-neutral-500">
              {loading ? 'LOADING...' : `${projects.length} PROJECT(S)`}
            </span>
          </div>

          {loading ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-5">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
              >
                <RefreshCw size={30} className="text-neutral-400" />
              </motion.div>

              <p className="text-sm tracking-widest text-neutral-500">
                LOADING PROJECTS
              </p>
            </div>
          ) : error ? (
            <div className="rounded-xl border border-red-500/20 bg-red-500/[0.04] px-6 py-16 text-center">
              <AlertCircle size={30} className="mx-auto text-red-400" />

              <p className="mt-5 text-neutral-300">{error}</p>

              <button
                onClick={() => window.location.reload()}
                className="mt-6 rounded-lg border border-white/15 px-5 py-2 text-sm text-white transition hover:bg-white/10"
              >
                Reload page
              </button>
            </div>
          ) : projects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="group overflow-hidden rounded-xl border border-white/10 bg-[#101010] transition-colors hover:border-white/30"
                >
                  {project.imageUrls[0] ? (
                    <div className="aspect-video overflow-hidden bg-[#171717]">
                      <img
                        src={project.imageUrls[0]}
                        alt={`${project.title} project screenshot`}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-[#171717] to-[#090909]">
                      <span className="text-xs tracking-[0.4em] text-neutral-700">
                        PROJECT PREVIEW
                      </span>
                    </div>
                  )}

                  <div className="p-7">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs tracking-wider text-neutral-600">
                        PROJECT {String(index + 1).padStart(2, '0')}
                      </p>

                      <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-wider text-neutral-400">
                        {project.progress_status.replace('-', ' ')}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold">
                      {project.title}
                    </h3>

                    {project.subtitle && (
                      <p className="mt-2 text-sm text-neutral-500">
                        {project.subtitle}
                      </p>
                    )}

                    <p className="mt-4 text-sm leading-7 text-neutral-400">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-400"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={`/projects/${project.category}/${project.slug}`}
                      className="mt-8 inline-flex items-center gap-2 text-sm text-white transition group-hover:text-neutral-400"
                    >
                      Explore project
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-white/10 px-6 py-20 text-center">
              <p className="text-lg text-neutral-400">
                Projects are being prepared.
              </p>

              <p className="mt-3 text-sm text-neutral-600">
                New {selectedCategory.name} projects will appear here once published.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
