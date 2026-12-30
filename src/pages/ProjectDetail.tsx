import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  Database,
  Code2,
  Play,
  FileSpreadsheet,
  AlertCircle,
  RefreshCw,
} from 'lucide-react'
import { motion } from 'motion/react'

import { categories } from '../data/categories'
import { getProjectBySlug } from '../lib/projects'
import type { ProjectWithImages } from '../types/project'

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url)
    let videoId = ''

    if (parsed.hostname.includes('youtu.be')) {
      videoId = parsed.pathname.slice(1)
    } else if (parsed.hostname.includes('youtube.com')) {
      videoId =
        parsed.searchParams.get('v') ||
        parsed.pathname.split('/').filter(Boolean).pop() ||
        ''
    }

    if (!videoId || !/^[\w-]{11}$/.test(videoId)) {
      return null
    }

    return `https://www.youtube-nocookie.com/embed/${videoId}`
  } catch {
    return null
  }
}

export default function ProjectDetail() {
  const { category: categoryParam, projectId } = useParams()

  const [project, setProject] = useState<ProjectWithImages | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadProject() {
      if (!projectId) {
        setProject(null)
        setLoading(false)
        return
      }

      setLoading(true)
      setError('')

      try {
        const record = await getProjectBySlug(projectId)

        if (active) {
          if (record && record.category === categoryParam) {
            setProject(record)
          } else {
            setProject(null)
          }
        }
      } catch (err) {
        console.error('Project detail loading error:', err)

        if (active) {
          setError('Unable to load this project. Please try again.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadProject()

    return () => {
      active = false
    }
  }, [projectId, categoryParam])

  if (loading) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[#080808] text-white">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
        >
          <RefreshCw size={32} className="text-neutral-400" />
        </motion.div>

        <p className="text-xs tracking-[0.3em] text-neutral-500">
          LOADING CASE STUDY
        </p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#080808] px-6 text-center text-white">
        <AlertCircle size={35} className="text-red-400" />

        <h1 className="mt-6 text-3xl font-semibold">
          Something went wrong.
        </h1>

        <p className="mt-4 text-neutral-400">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-8 rounded-full border border-white/20 px-6 py-3 text-sm transition hover:bg-white/10"
        >
          Try again
        </button>
      </main>
    )
  }

  if (!project) {
    return (
      <main className="min-h-screen bg-[#080808] px-6 pt-40 text-white md:px-16">
        <h1 className="text-4xl font-semibold">Project not found.</h1>

        <p className="mt-4 text-neutral-500">
          This project may not exist or may not have been published.
        </p>

        <Link
          to={categoryParam ? `/projects/${categoryParam}` : '/'}
          className="mt-8 inline-flex items-center gap-2 text-neutral-400 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Return to projects
        </Link>
      </main>
    )
  }

  const category = categories.find(
    (item) => item.id === project.category
  )

  const videoUrl = project.video_url.trim()
  const youtubeEmbedUrl = getYouTubeEmbedUrl(videoUrl)
  const isDirectVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(videoUrl)

  return (
    <main className="min-h-screen bg-[#080808] px-6 pb-24 pt-36 text-white md:px-16">
      <div className="mx-auto max-w-7xl">

        <Link
          to={`/projects/${project.category}`}
          className="mb-12 inline-flex items-center gap-3 text-sm text-neutral-500 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to {category?.shortName || 'Projects'}
        </Link>

        {/* Project heading */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="border-b border-white/10 pb-16"
        >
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/10 px-4 py-2 text-xs tracking-wider text-neutral-400">
              {category?.shortName || project.category.toUpperCase()}
            </span>

            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs text-emerald-400">
              {project.progress_status.replace('-', ' ').toUpperCase()}
            </span>
          </div>

          <p className="mb-5 text-xs tracking-[0.35em] text-neutral-500">
            PROJECT CASE STUDY
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-tight md:text-8xl">
            {project.title}
            <span className="text-neutral-600">.</span>
          </h1>

          {project.subtitle && (
            <p className="mt-7 max-w-2xl text-lg leading-8 text-neutral-400">
              {project.subtitle}
            </p>
          )}

          <p className="mt-5 max-w-2xl leading-8 text-neutral-500">
            {project.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-neutral-300"
              >
                <Code2 size={18} />
                View Source Code
                <ArrowUpRight size={16} />
              </a>
            )}

            {project.video_url && (
              <a
                href={project.video_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-sm text-white transition hover:bg-white/10"
              >
                <Play size={16} />
                Watch Walkthrough
              </a>
            )}

            {project.download_url && (
              <a
                href={project.download_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-sm text-white transition hover:bg-white/10"
              >
                <FileSpreadsheet size={17} />
                Download Project File
              </a>
            )}
          </div>
        </motion.section>

        {/* Business problem and dataset */}
        <section className="grid gap-12 border-b border-white/10 py-20 md:grid-cols-2">
          <div>
            <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
              01 / BUSINESS PROBLEM
            </p>

            <h2 className="mb-6 text-3xl font-semibold">
              The Challenge.
            </h2>

            <p className="leading-8 text-neutral-400">
              {project.business_problem || 'The business problem will be documented here.'}
            </p>
          </div>

          <div>
            <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
              02 / DATASET
            </p>

            <h2 className="mb-6 text-3xl font-semibold">
              The Data.
            </h2>

            <div className="rounded-2xl border border-white/10 bg-[#101010] p-7">
              <Database size={25} className="mb-5 text-emerald-400" />

              <h3 className="font-medium">
                {project.dataset.name || 'Dataset information pending'}
              </h3>

              <p className="mt-3 text-sm text-neutral-500">
                Source: {project.dataset.source || 'To be added'}
              </p>

              {project.dataset.rows !== undefined && (
                <p className="mt-2 text-sm text-neutral-500">
                  Rows: {project.dataset.rows.toLocaleString()}
                </p>
              )}

              {project.dataset.columns !== undefined && (
                <p className="mt-2 text-sm text-neutral-500">
                  Columns: {project.dataset.columns}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Objectives */}
        <section className="border-b border-white/10 py-20">
          <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
            03 / PROJECT OBJECTIVES
          </p>

          <h2 className="mb-10 text-3xl font-semibold">
            What I Set Out to Achieve.
          </h2>

          {project.objectives.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {project.objectives.map((objective, index) => (
                <div
                  key={index}
                  className="flex gap-5 rounded-2xl border border-white/10 bg-[#101010] p-7"
                >
                  <span className="text-sm text-emerald-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <p className="leading-7 text-neutral-300">
                    {objective}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500">
              Project objectives will be documented as the analysis progresses.
            </p>
          )}
        </section>

        {/* Tools */}
        <section className="border-b border-white/10 py-20">
          <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
            04 / TECHNOLOGY
          </p>

          <h2 className="mb-10 text-3xl font-semibold">
            Tools & Technologies.
          </h2>

          <div className="flex flex-wrap gap-3">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-white/10 bg-[#101010] px-5 py-3 text-sm text-neutral-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </section>

        {/* Data preparation */}
        <section className="border-b border-white/10 py-20">
          <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
            05 / DATA PREPARATION
          </p>

          <h2 className="mb-10 text-3xl font-semibold">
            Preparing the Data.
          </h2>

          {project.data_preparation.length > 0 ? (
            <div className="space-y-4">
              {project.data_preparation.map((step, index) => (
                <div
                  key={index}
                  className="flex gap-5 rounded-xl border border-white/10 bg-[#101010] p-6"
                >
                  <span className="text-sm text-emerald-400">
                    STEP {String(index + 1).padStart(2, '0')}
                  </span>

                  <p className="leading-7 text-neutral-300">{step}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500">
              Data preparation activities will be documented during the cleaning process.
            </p>
          )}
        </section>

        {/* Analysis */}
        <section className="border-b border-white/10 py-20">
          <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
            06 / ANALYTICAL APPROACH
          </p>

          <h2 className="mb-10 text-3xl font-semibold">
            Analysing the Data.
          </h2>

          {project.analysis.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {project.analysis.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-[#101010] p-7"
                >
                  <p className="mb-5 text-sm text-emerald-400">
                    ANALYSIS {String(index + 1).padStart(2, '0')}
                  </p>

                  <p className="leading-7 text-neutral-300">{item}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500">
              Analytical techniques and calculations will be documented here.
            </p>
          )}
        </section>

        {/* Methodology */}
        <section className="border-b border-white/10 py-20">
          <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
            07 / METHODOLOGY
          </p>

          <h2 className="mb-10 text-3xl font-semibold">
            How I Approached It.
          </h2>

          {project.methodology.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {project.methodology.map((step, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-[#101010] p-7"
                >
                  <p className="mb-5 text-sm text-emerald-400">
                    STEP {String(index + 1).padStart(2, '0')}
                  </p>

                  <p className="leading-7 text-neutral-300">{step}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500">
              Project methodology will be documented as the analysis progresses.
            </p>
          )}
        </section>

        {/* Screenshots */}
        <section className="border-b border-white/10 py-20">
          <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
            08 / PROJECT VISUALS
          </p>

          <h2 className="mb-10 text-3xl font-semibold">
            Inside the Project.
          </h2>

          {project.imageUrls.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {project.imageUrls.map((image, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#101010]"
                >
                  <img
                    src={image}
                    alt={`${project.title} screenshot ${index + 1}`}
                    className="h-auto w-full object-cover transition duration-500 hover:scale-[1.02]"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#101010] p-8 text-center">
              <FileSpreadsheet size={35} className="mb-5 text-neutral-500" />

              <p className="text-neutral-300">
                Project screenshots coming soon.
              </p>

              <p className="mt-2 text-sm text-neutral-600">
                Workbook and dashboard previews will appear here.
              </p>
            </div>
          )}
        </section>

        {/* Video walkthrough */}
        <section className="border-b border-white/10 py-20">
          <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
            09 / VIDEO WALKTHROUGH
          </p>

          <h2 className="mb-4 text-3xl font-semibold">
            Watch the Analysis.
          </h2>

          <p className="mb-10 max-w-2xl leading-7 text-neutral-500">
            Follow the analytical process, explore the findings and see how the project was completed.
          </p>

          {youtubeEmbedUrl ? (
            <div className="aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
              <iframe
                src={youtubeEmbedUrl}
                title={`${project.title} video walkthrough`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
          ) : isDirectVideo ? (
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
              <video
                className="aspect-video w-full"
                controls
                playsInline
                preload="metadata"
              >
                <source src={videoUrl} />
                Your browser does not support HTML5 video.
              </video>
            </div>
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#101010] p-8 text-center">
              <Play size={35} className="mb-5 text-neutral-500" />

              <p className="text-neutral-300">
                Video walkthrough coming soon.
              </p>

              <p className="mt-2 text-sm text-neutral-600">
                A narrated demonstration will appear here.
              </p>
            </div>
          )}
        </section>

        {/* Findings and recommendations */}
        <section className="grid gap-12 border-b border-white/10 py-20 md:grid-cols-2">
          <div>
            <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
              10 / FINDINGS
            </p>

            <h2 className="mb-8 text-3xl font-semibold">
              Key Insights.
            </h2>

            {project.findings.length > 0 ? (
              <ul className="space-y-5">
                {project.findings.map((finding, index) => (
                  <li key={index} className="flex gap-4 text-neutral-400">
                    <span className="text-emerald-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="leading-7">{finding}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="leading-8 text-neutral-500">
                Findings will be added after completing and validating the analysis.
              </p>
            )}
          </div>

          <div>
            <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
              11 / RECOMMENDATIONS
            </p>

            <h2 className="mb-8 text-3xl font-semibold">
              Business Impact.
            </h2>

            {project.recommendations.length > 0 ? (
              <ul className="space-y-5">
                {project.recommendations.map((recommendation, index) => (
                  <li key={index} className="flex gap-4 text-neutral-400">
                    <span className="text-emerald-400">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="leading-7">{recommendation}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="leading-8 text-neutral-500">
                Recommendations will be based on the actual findings from the analysis.
              </p>
            )}
          </div>
        </section>

        {/* Footer navigation */}
        <div className="flex flex-wrap items-center justify-between gap-6 pt-12">
          <Link
            to={`/projects/${project.category}`}
            className="flex items-center gap-3 text-sm text-neutral-400 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to project folder
          </Link>

          <Link
            to="/#projects"
            className="flex items-center gap-3 text-sm text-white transition hover:text-emerald-400"
          >
            Explore other projects
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
    </main>
  )
}
