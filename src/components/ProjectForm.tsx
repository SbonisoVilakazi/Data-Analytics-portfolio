import { useState, type FormEvent } from 'react'
import { X, UploadCloud, Image as ImageIcon } from 'lucide-react'
import { supabase } from '../lib/supabase'
import type {
  AnalyticsProject,
  ProjectCategory,
  ProjectStatus,
} from '../types/project'

interface ProjectFormProps {
  project?: AnalyticsProject
  onClose: () => void
  onSaved: () => void
}

const BUCKET_NAME = 'project-images'

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function splitLines(value: string) {
  return value
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)
}

const inputClass =
  'w-full rounded-xl border border-neutral-800 bg-black px-4 py-3 text-sm text-white outline-none transition focus:border-neutral-500'

const labelClass = 'mb-2 block text-sm text-neutral-300'

export default function ProjectForm({
  project,
  onClose,
  onSaved,
}: ProjectFormProps) {
  const [title, setTitle] = useState(project?.title ?? '')
  const [slug, setSlug] = useState(project?.slug ?? '')
  const [category, setCategory] = useState<ProjectCategory>(
    project?.category ?? 'excel'
  )
  const [subtitle, setSubtitle] = useState(project?.subtitle ?? '')
  const [description, setDescription] = useState(project?.description ?? '')
  const [businessProblem, setBusinessProblem] = useState(
    project?.business_problem ?? ''
  )
  const [datasetName, setDatasetName] = useState(project?.dataset?.name ?? '')
  const [datasetSource, setDatasetSource] = useState(
    project?.dataset?.source ?? ''
  )
  const [datasetRows, setDatasetRows] = useState(
    project?.dataset?.rows?.toString() ?? ''
  )
  const [datasetColumns, setDatasetColumns] = useState(
    project?.dataset?.columns?.toString() ?? ''
  )
  const [objectives, setObjectives] = useState(
    project?.objectives?.join('\n') ?? ''
  )
  const [tools, setTools] = useState(project?.tools?.join('\n') ?? '')
  const [dataPreparation, setDataPreparation] = useState(
    project?.data_preparation?.join('\n') ?? ''
  )
  const [analysis, setAnalysis] = useState(
    project?.analysis?.join('\n') ?? ''
  )
  const [methodology, setMethodology] = useState(
    project?.methodology?.join('\n') ?? ''
  )
  const [findings, setFindings] = useState(
    project?.findings?.join('\n') ?? ''
  )
  const [recommendations, setRecommendations] = useState(
    project?.recommendations?.join('\n') ?? ''
  )
  const [videoUrl, setVideoUrl] = useState(project?.video_url ?? '')
  const [githubUrl, setGithubUrl] = useState(project?.github_url ?? '')
  const [downloadUrl, setDownloadUrl] = useState(
    project?.download_url ?? ''
  )
  const [status, setStatus] = useState<ProjectStatus>(
    project?.progress_status ?? 'planned'
  )
  const [displayOrder, setDisplayOrder] = useState(
    project?.display_order?.toString() ?? '0'
  )
  const [isPublished, setIsPublished] = useState(
    project?.is_published ?? false
  )
  const [screenshots, setScreenshots] = useState<File[]>([])
  const [existingScreenshots, setExistingScreenshots] = useState<string[]>(
    project?.screenshots ?? []
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleTitleChange(value: string) {
    setTitle(value)

    if (!project) {
      setSlug(toSlug(value))
    }
  }

  function removeExistingScreenshot(path: string) {
    setExistingScreenshots((current) =>
      current.filter((item) => item !== path)
    )
  }

  function removeNewScreenshot(index: number) {
    setScreenshots((current) =>
      current.filter((_, itemIndex) => itemIndex !== index)
    )
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    const cleanSlug = toSlug(slug)

    if (!cleanSlug) {
      setError('Please provide a valid project URL slug.')
      return
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

    for (const image of screenshots) {
      if (!allowedTypes.includes(image.type)) {
        setError('Only JPG, PNG and WebP screenshots are allowed.')
        return
      }

      if (image.size > 10 * 1024 * 1024) {
        setError('Each screenshot must be 10 MB or smaller.')
        return
      }
    }

    setLoading(true)

    const uploadedPaths: string[] = []

    try {
      for (const image of screenshots) {
        const extension =
          image.name.split('.').pop()?.toLowerCase() || 'jpg'

        const imagePath =
          `${cleanSlug}/${crypto.randomUUID()}.${extension}`

        const { error: uploadError } = await supabase.storage
          .from(BUCKET_NAME)
          .upload(imagePath, image, {
            contentType: image.type,
            upsert: false,
          })

        if (uploadError) throw uploadError

        uploadedPaths.push(imagePath)
      }

      const projectData = {
        title: title.trim(),
        slug: cleanSlug,
        category,
        subtitle: subtitle.trim(),
        description: description.trim(),
        business_problem: businessProblem.trim(),
        objectives: splitLines(objectives),
        dataset: {
          name: datasetName.trim(),
          source: datasetSource.trim(),
          ...(datasetRows.trim()
            ? { rows: Number(datasetRows) }
            : {}),
          ...(datasetColumns.trim()
            ? { columns: Number(datasetColumns) }
            : {}),
        },
        tools: splitLines(tools),
        data_preparation: splitLines(dataPreparation),
        analysis: splitLines(analysis),
        methodology: splitLines(methodology),
        findings: splitLines(findings),
        recommendations: splitLines(recommendations),
        screenshots: [...existingScreenshots, ...uploadedPaths],
        video_url: videoUrl.trim(),
        github_url: githubUrl.trim(),
        download_url: downloadUrl.trim(),
        progress_status: status,
        is_published: isPublished,
        display_order: Number(displayOrder) || 0,
      }

      const result = project
        ? await supabase
            .from('projects')
            .update(projectData)
            .eq('id', project.id)
        : await supabase
            .from('projects')
            .insert(projectData)

      if (result.error) throw result.error

      const removedPaths = (project?.screenshots ?? []).filter(
        (path) => !existingScreenshots.includes(path)
      )

      if (removedPaths.length > 0) {
        const { error: removalError } = await supabase.storage
          .from(BUCKET_NAME)
          .remove(removedPaths)

        if (removalError) {
          console.error('Unable to remove old screenshots:', removalError)
        }
      }

      onSaved()
    } catch (err) {
      if (uploadedPaths.length > 0) {
        await supabase.storage
          .from(BUCKET_NAME)
          .remove(uploadedPaths)
      }

      console.error('Project save error:', err)

      setError(
        err instanceof Error
          ? err.message
          : 'Unable to save the project. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-form-title"
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-neutral-800 bg-[#111111] p-6 shadow-2xl md:p-8"
      >
        <div className="mb-7 flex items-center justify-between">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-neutral-500">
              Portfolio management
            </p>
            <h2 id="project-form-title" className="text-2xl font-semibold">
              {project ? 'Edit project' : 'Add project'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Close form"
            className="rounded-full border border-neutral-800 p-2 text-neutral-400 transition hover:bg-neutral-800 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          <section className="space-y-5">
            <h3 className="border-b border-neutral-800 pb-3 text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Project information
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Project title *</label>
                <input
                  required
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className={inputClass}
                  placeholder="Nike Sales Analysis"
                />
              </div>

              <div>
                <label className={labelClass}>URL slug *</label>
                <input
                  required
                  value={slug}
                  onChange={(e) => setSlug(toSlug(e.target.value))}
                  className={inputClass}
                  placeholder="nike-sales-analysis"
                />
              </div>

              <div>
                <label className={labelClass}>Category *</label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as ProjectCategory)
                  }
                  className={inputClass}
                >
                  <option value="excel">Excel</option>
                  <option value="power-bi">Power BI</option>
                  <option value="sql">SQL</option>
                  <option value="python">Python</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Subtitle</label>
                <input
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className={inputClass}
                  placeholder="Retail Performance & Sales Intelligence"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Short description *</label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={inputClass}
                placeholder="A concise overview of the project."
              />
            </div>

            <div>
              <label className={labelClass}>Business problem</label>
              <textarea
                rows={4}
                value={businessProblem}
                onChange={(e) => setBusinessProblem(e.target.value)}
                className={inputClass}
                placeholder="What business problem does this project address?"
              />
            </div>
          </section>

          <section className="space-y-5">
            <h3 className="border-b border-neutral-800 pb-3 text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Dataset and objectives
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Dataset name</label>
                <input
                  value={datasetName}
                  onChange={(e) => setDatasetName(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Dataset source</label>
                <input
                  value={datasetSource}
                  onChange={(e) => setDatasetSource(e.target.value)}
                  className={inputClass}
                  placeholder="Kaggle, personal dataset, etc."
                />
              </div>

              <div>
                <label className={labelClass}>Number of rows</label>
                <input
                  type="number"
                  min="0"
                  value={datasetRows}
                  onChange={(e) => setDatasetRows(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Number of columns</label>
                <input
                  type="number"
                  min="0"
                  value={datasetColumns}
                  onChange={(e) => setDatasetColumns(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Project objectives</label>
              <textarea
                rows={4}
                value={objectives}
                onChange={(e) => setObjectives(e.target.value)}
                className={inputClass}
                placeholder="Enter one objective per line."
              />
            </div>

            <div>
              <label className={labelClass}>Tools used</label>
              <textarea
                rows={3}
                value={tools}
                onChange={(e) => setTools(e.target.value)}
                className={inputClass}
                placeholder={'Microsoft Excel\nPivot Tables\nCharts'}
              />
            </div>
          </section>

          <section className="space-y-5">
            <h3 className="border-b border-neutral-800 pb-3 text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Case study content
            </h3>

            {[
              {
                label: 'Data preparation',
                value: dataPreparation,
                setter: setDataPreparation,
              },
              {
                label: 'Analysis',
                value: analysis,
                setter: setAnalysis,
              },
              {
                label: 'Methodology',
                value: methodology,
                setter: setMethodology,
              },
              {
                label: 'Key findings',
                value: findings,
                setter: setFindings,
              },
              {
                label: 'Recommendations',
                value: recommendations,
                setter: setRecommendations,
              },
            ].map((field) => (
              <div key={field.label}>
                <label className={labelClass}>{field.label}</label>
                <textarea
                  rows={4}
                  value={field.value}
                  onChange={(e) => field.setter(e.target.value)}
                  className={inputClass}
                  placeholder="Enter one point per line."
                />
              </div>
            ))}
          </section>

          <section className="space-y-5">
            <h3 className="border-b border-neutral-800 pb-3 text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Media and project links
            </h3>

            <div>
              <label className={labelClass}>Project screenshots</label>

              <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-neutral-700 bg-black px-5 py-8 text-center transition hover:border-neutral-400">
                <UploadCloud size={30} className="text-neutral-400" />
                <span className="text-sm text-neutral-300">
                  Choose one or more screenshots
                </span>
                <span className="text-xs text-neutral-500">
                  JPG, PNG or WebP · Maximum 10 MB each
                </span>
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) =>
                    setScreenshots((current) => [
                      ...current,
                      ...Array.from(e.target.files ?? []),
                    ])
                  }
                />
              </label>

              {existingScreenshots.length > 0 && (
                <div className="mt-3 space-y-2">
                  <p className="text-xs text-neutral-500">
                    Existing screenshots
                  </p>
                  {existingScreenshots.map((path) => (
                    <div
                      key={path}
                      className="flex items-center justify-between gap-3 rounded-lg border border-neutral-800 p-3 text-xs"
                    >
                      <span className="truncate text-neutral-300">{path}</span>
                      <button
                        type="button"
                        onClick={() => removeExistingScreenshot(path)}
                        className="shrink-0 text-red-400 hover:text-red-300"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {screenshots.length > 0 && (
                <div className="mt-3 space-y-2">
                  <p className="text-xs text-neutral-500">
                    New screenshots
                  </p>
                  {screenshots.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="flex items-center justify-between gap-3 rounded-lg border border-neutral-800 p-3 text-xs"
                    >
                      <span className="flex min-w-0 items-center gap-2 truncate text-neutral-300">
                        <ImageIcon size={15} />
                        {file.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeNewScreenshot(index)}
                        className="shrink-0 text-red-400 hover:text-red-300"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className={labelClass}>Video walkthrough URL</label>
              <input
                type="url"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className={inputClass}
                placeholder="https://www.youtube.com/watch?v=..."
              />
            </div>

            <div>
              <label className={labelClass}>GitHub repository URL</label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                className={inputClass}
                placeholder="https://github.com/..."
              />
            </div>

            <div>
              <label className={labelClass}>Dataset download URL</label>
              <input
                type="url"
                value={downloadUrl}
                onChange={(e) => setDownloadUrl(e.target.value)}
                className={inputClass}
                placeholder="https://..."
              />
            </div>
          </section>

          <section className="space-y-5">
            <h3 className="border-b border-neutral-800 pb-3 text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Publishing settings
            </h3>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Project status</label>
                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as ProjectStatus)
                  }
                  className={inputClass}
                >
                  <option value="planned">Planned</option>
                  <option value="in-progress">In progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Display order</label>
                <input
                  type="number"
                  min="0"
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-3 text-sm text-neutral-300">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="h-4 w-4 accent-white"
              />
              Publish this project immediately
            </label>
          </section>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-900 bg-red-950/30 p-3 text-sm text-red-300"
            >
              {error}
            </div>
          )}

          <div className="flex flex-wrap justify-end gap-3 border-t border-neutral-800 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-xl border border-neutral-700 px-5 py-3 text-sm text-neutral-300 transition hover:bg-neutral-800 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? 'Saving project...'
                : project
                  ? 'Save changes'
                  : 'Create project'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
