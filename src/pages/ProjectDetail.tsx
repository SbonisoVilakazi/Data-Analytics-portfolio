import { Link, useParams } from 'react-router-dom'

import {
  ArrowLeft,
  ArrowUpRight,
  Database,
  Code2,
  Play,
  FileSpreadsheet,
} from 'lucide-react'

import { projects } from '../data/projects'
import { categories } from '../data/categories'

export default function ProjectDetail() {
  const { projectId } = useParams()

  const project = projects.find((item) => item.id === projectId)

  if (!project) {
    return (
      <main className="min-h-screen bg-[#080808] px-8 pt-40 text-white md:px-16">
        <h1 className="text-4xl font-semibold">Project not found.</h1>
        <Link to="/" className="mt-6 inline-block text-neutral-400 hover:text-white">
          Return home
        </Link>
      </main>
    )
  }

  const category = categories.find(
    (item) => item.id === project.category
  )

  return (
    <main className="min-h-screen bg-[#080808] px-8 pb-24 pt-36 text-white md:px-16">

      <div className="mx-auto max-w-7xl">

        {/* Back navigation */}
        <Link
          to={`/projects/${project.category}`}
          className="mb-12 inline-flex items-center gap-3 text-sm text-neutral-500 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to {category?.shortName || 'Projects'}
        </Link>

        {/* Project heading */}
        <section className="border-b border-white/10 pb-16">

          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/10 px-4 py-2 text-xs tracking-wider text-neutral-400">
              {category?.shortName || project.category.toUpperCase()}
            </span>

            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs text-emerald-400">
              {project.status.replace('-', ' ').toUpperCase()}
            </span>
          </div>

          <p className="mb-5 text-xs tracking-[0.35em] text-neutral-500">
            PROJECT CASE STUDY
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-tight md:text-8xl">
            {project.title}
            <span className="text-neutral-600">.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-neutral-400">
            {project.subtitle}
          </p>

          <p className="mt-5 max-w-2xl leading-8 text-neutral-500">
            {project.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-neutral-300"
              >
             <Code2 size={18} />
                View Source Code
                <ArrowUpRight size={16} />
              </a>
            )}

            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-sm text-white transition hover:bg-white/10"
              >
                <Play size={16} />
                Watch Walkthrough
              </a>
            )}

          </div>

        </section>

        {/* Project overview */}
        <section className="grid gap-12 border-b border-white/10 py-20 md:grid-cols-2">

          <div>
            <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
              01 / BUSINESS PROBLEM
            </p>

            <h2 className="mb-6 text-3xl font-semibold">
              The Challenge.
            </h2>

            <p className="leading-8 text-neutral-400">
              {project.businessProblem}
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
                {project.dataset.name}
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
        
{/* Project objectives */}
<section className="border-b border-white/10 py-20">

  <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
    02 / PROJECT OBJECTIVES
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
            03 / TECHNOLOGY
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
    04 / DATA PREPARATION
  </p>

  <h2 className="mb-10 text-3xl font-semibold">
    Preparing the Data.
  </h2>

  {project.dataPreparation.length > 0 ? (
    <div className="space-y-4">
      {project.dataPreparation.map((step, index) => (
        <div
          key={index}
          className="flex gap-5 rounded-xl border border-white/10 bg-[#101010] p-6"
        >
          <span className="text-sm text-emerald-400">
            STEP {String(index + 1).padStart(2, '0')}
          </span>

          <p className="leading-7 text-neutral-300">
            {step}
          </p>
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
    05 / ANALYTICAL APPROACH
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
            ANALYSIS 0{index + 1}
          </p>

          <p className="leading-7 text-neutral-300">
            {item}
          </p>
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
            04 / METHODOLOGY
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
                    STEP 0{index + 1}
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
            05 / PROJECT VISUALS
          </p>

          <h2 className="mb-10 text-3xl font-semibold">
            Inside the Project.
          </h2>

          {project.screenshots.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {project.screenshots.map((image, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#101010]"
                >
                  <img
                    src={image}
                    alt={`${project.title} screenshot ${index + 1}`}
                    className="h-auto w-full object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#101010] p-8 text-center">
              <FileSpreadsheet size={35} className="mb-5 text-neutral-500" />
              <p className="text-neutral-300">Project screenshots coming soon.</p>
              <p className="mt-2 text-sm text-neutral-600">
                Workbook and dashboard previews will appear here.
              </p>
            </div>
          )}

        </section>

        {/* Video walkthrough */}
        {/* Video walkthrough */}
<section className="border-b border-white/10 py-20">

  <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
    06 / VIDEO WALKTHROUGH
  </p>

  <h2 className="mb-4 text-3xl font-semibold">
    Watch the Analysis.
  </h2>

  <p className="mb-10 max-w-2xl leading-7 text-neutral-500">
    Follow the analytical process, explore the findings
    and see how the project was completed.
  </p>

  {project.videoUrl ? (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">

      <video
        className="aspect-video w-full"
        controls
        playsInline
        preload="metadata"
      >
        <source
          src={project.videoUrl}
          type="video/mp4"
        />

        <track
          kind="captions"
          src="/videos/nike-analysis-en.vtt"
          srcLang="en"
          label="English"
        />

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

        {/* Findings */}
        <section className="grid gap-12 border-b border-white/10 py-20 md:grid-cols-2">

          <div>
            <p className="mb-5 text-xs tracking-[0.3em] text-neutral-500">
              07 / FINDINGS
            </p>

            <h2 className="mb-8 text-3xl font-semibold">
              Key Insights.
            </h2>

            {project.findings.length > 0 ? (
              <ul className="space-y-5">
                {project.findings.map((finding, index) => (
                  <li key={index} className="flex gap-4 text-neutral-400">
                    <span className="text-emerald-400">0{index + 1}</span>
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
              08 / RECOMMENDATIONS
            </p>

            <h2 className="mb-8 text-3xl font-semibold">
              Business Impact.
            </h2>

            {project.recommendations.length > 0 ? (
              <ul className="space-y-5">
                {project.recommendations.map((recommendation, index) => (
                  <li key={index} className="flex gap-4 text-neutral-400">
                    <span className="text-emerald-400">↗</span>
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
