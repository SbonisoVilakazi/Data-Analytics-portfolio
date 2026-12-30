import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Database,
  FileSpreadsheet,
  ChartColumn,
  ArrowUpRight,
} from 'lucide-react'
import { motion } from 'motion/react'
import { categories } from '../data/categories'
import { getPublishedProjects } from '../lib/projects'
import type { ProjectWithImages } from '../types/project'

export default function Projects() {
  const [projects, setProjects] = useState<ProjectWithImages[]>([])

  useEffect(() => {
    let active = true

    async function loadProjects() {
      try {
        const records = await getPublishedProjects()

        if (active) {
          setProjects(records)
        }
      } catch (error) {
        console.error('Unable to load project counts:', error)
      }
    }

    loadProjects()

    return () => {
      active = false
    }
  }, [])

  return (
    <section
      id="projects"
      className="bg-[#080808] px-8 py-32 md:px-16"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-14">
          <p className="mb-5 text-xs tracking-[0.35em] text-neutral-500">
            03 / MY WORK
          </p>

          <h2 className="text-4xl font-semibold md:text-6xl">
            Explore My <span className="text-neutral-500">Projects.</span>
          </h2>

          <p className="mt-5 max-w-xl text-neutral-400">
            Select a technology to explore my analytical projects,
            practical work and business insights.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">

          {categories.map((category, index) => {
            const Icon = category.id === 'excel'
              ? FileSpreadsheet
              : category.id === 'power-bi'
                ? ChartColumn
                : category.id === 'sql'
                  ? Database
                  : null

            const projectCount = projects.filter(
              project => project.category === category.id
            ).length

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  to={`/projects/${category.id}`}
                  className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#101010] p-8 transition duration-500 hover:-translate-y-2 hover:border-white/30 md:min-h-[340px] md:p-10"
                >

                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-[0.08] blur-3xl transition duration-500 group-hover:opacity-20"
                    style={{ backgroundColor: category.color }}
                  />

                  <div className="relative flex items-start justify-between">

                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] p-5">

                      {category.icon ? (
                        <svg
                          viewBox="0 0 24 24"
                          className="h-full w-full"
                          fill="currentColor"
                          style={{ color: category.color }}
                          aria-label={category.name}
                        >
                          <path d={category.icon.path} />
                        </svg>
                      ) : Icon ? (
                        <Icon
                          size={43}
                          color={category.color}
                          strokeWidth={1.5}
                        />
                      ) : null}

                    </div>

                    <ArrowUpRight
                      className="text-neutral-600 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                      size={25}
                    />

                  </div>

                  <div className="relative mt-12">

                    <p className="mb-3 text-xs tracking-[0.25em] text-neutral-600">
                      ANALYTICS CATEGORY
                    </p>

                    <h3 className="text-2xl font-semibold text-white md:text-3xl">
                      {category.shortName}
                    </h3>

                    <p className="mt-3 max-w-sm text-sm leading-6 text-neutral-500">
                      {category.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between">
                      <p className="text-xs font-medium tracking-wider text-neutral-400">
                        {projectCount} {projectCount === 1 ? 'PROJECT' : 'PROJECTS'}
                      </p>

                      <p className="text-xs font-medium tracking-wider text-neutral-400 transition group-hover:text-white">
                        OPEN PROJECT FOLDER
                      </p>
                    </div>

                  </div>

                </Link>
              </motion.div>
            )
          })}

        </div>
      </div>
    </section>
  )
}
