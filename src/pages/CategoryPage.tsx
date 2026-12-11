
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { categories } from '../data/categories'

export default function CategoryPage() {
  const { category } = useParams()

  const selectedCategory = categories.find(
    (item) => item.id === category
  )

  if (!selectedCategory) {
    return (
      <section className="min-h-screen bg-[#080808] px-8 py-40 text-center text-white">
        <h1 className="text-3xl font-semibold">Category not found</h1>
        <Link to="/" className="mt-6 inline-block text-neutral-400">
          Return home
        </Link>
      </section>
    )
  }

  return (
    <section className="min-h-screen bg-[#080808] px-8 pb-24 pt-36 md:px-16">

      <div className="mx-auto max-w-7xl">

        <Link
          to="/#projects"
          className="mb-12 inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to categories
        </Link>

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

        <div className="mt-16 border-t border-white/10 pt-10">

          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-xl font-medium text-white">
              My Projects
            </h2>

            <span className="text-xs text-neutral-500">
              {selectedCategory.projects.length} PROJECT(S)
            </span>
          </div>

          {selectedCategory.projects.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">

              {selectedCategory.projects.map((project, index) => (
                <div
                  key={project.id}
                  className="group rounded-xl border border-white/10 bg-[#101010] p-7 transition hover:border-white/30"
                >
                  <p className="text-xs text-neutral-600">
                    PROJECT {String(index + 1).padStart(2, '0')}
                  </p>

                  <h3 className="mt-5 text-2xl font-semibold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-neutral-400">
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
  to={`/projects/${selectedCategory.id}/${project.id}`}
  className="mt-8 flex items-center gap-2 text-sm text-white transition group-hover:text-neutral-400"
>
  Explore project
  <ArrowUpRight size={17} />
</Link>
                </div>
              ))}

            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-white/10 px-6 py-20 text-center">
              <p className="text-lg text-neutral-400">
                Projects are being prepared.
              </p>
              <p className="mt-3 text-sm text-neutral-600">
                New {selectedCategory.name} projects will appear here.
              </p>
            </div>
          )}

        </div>
      </div>
    </section>
  )
}
