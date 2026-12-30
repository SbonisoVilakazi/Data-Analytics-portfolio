
import { useState, type FormEvent } from 'react'
import { X, UploadCloud, Image as ImageIcon } from 'lucide-react'
import { supabase } from '../lib/supabase'

interface AchievementFormProps {
  onClose: () => void
  onCreated: () => void
}

export default function AchievementForm({
  onClose,
  onCreated,
}: AchievementFormProps) {
  const [title, setTitle] = useState('')
  const [issuer, setIssuer] = useState('')
  const [achievementDate, setAchievementDate] = useState('')
  const [caption, setCaption] = useState('')
  const [verificationUrl, setVerificationUrl] = useState('')
  const [image, setImage] = useState<File | null>(null)
  const [isPublished, setIsPublished] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (!image) {
      setError('Please select a certificate image.')
      return
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']

    if (!allowedTypes.includes(image.type)) {
      setError('Only JPG, PNG and WebP images are allowed.')
      return
    }

    if (image.size > 5 * 1024 * 1024) {
      setError('The image must be smaller than 5 MB.')
      return
    }

    setLoading(true)

    const extension = image.name.split('.').pop()?.toLowerCase() || 'jpg'
    const imagePath = `${Date.now()}-${crypto.randomUUID()}.${extension}`

    try {
      const { error: uploadError } = await supabase.storage
        .from('certificate-images')
        .upload(imagePath, image, {
          contentType: image.type,
          upsert: false,
        })

      if (uploadError) throw uploadError

      const { error: insertError } = await supabase
        .from('achievements')
        .insert({
          title: title.trim(),
          issuer: issuer.trim(),
          achievement_date: achievementDate || null,
          caption: caption.trim(),
          verification_url: verificationUrl.trim() || null,
          image_path: imagePath,
          is_published: isPublished,
        })

      if (insertError) {
        await supabase.storage
          .from('certificate-images')
          .remove([imagePath])

        throw insertError
      }

      onCreated()
    } catch (err) {
      console.error('Certificate upload error:', err)
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to upload the certificate. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="achievement-form-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-neutral-800 bg-[#111111] p-6 shadow-2xl md:p-8"
      >
        <div className="mb-7 flex items-center justify-between">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-neutral-500">
              Portfolio management
            </p>
            <h2
              id="achievement-form-title"
              className="text-2xl font-semibold"
            >
              Add certificate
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

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-neutral-300">
              Certificate title *
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Data Analytics Fundamentals"
              className="w-full rounded-xl border border-neutral-800 bg-black px-4 py-3 text-sm text-white outline-none transition focus:border-neutral-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-neutral-300">
              Issuing organisation *
            </label>
            <input
              required
              value={issuer}
              onChange={(e) => setIssuer(e.target.value)}
              placeholder="e.g. Microsoft"
              className="w-full rounded-xl border border-neutral-800 bg-black px-4 py-3 text-sm text-white outline-none transition focus:border-neutral-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-neutral-300">
              Achievement date
            </label>
            <input
              type="date"
              value={achievementDate}
              onChange={(e) => setAchievementDate(e.target.value)}
              className="w-full rounded-xl border border-neutral-800 bg-black px-4 py-3 text-sm text-white outline-none focus:border-neutral-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-neutral-300">
              Description *
            </label>
            <textarea
              required
              rows={4}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Briefly describe what you learned or achieved."
              className="w-full resize-y rounded-xl border border-neutral-800 bg-black px-4 py-3 text-sm text-white outline-none focus:border-neutral-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-neutral-300">
              Verification URL
            </label>
            <input
              type="url"
              value={verificationUrl}
              onChange={(e) => setVerificationUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-xl border border-neutral-800 bg-black px-4 py-3 text-sm text-white outline-none focus:border-neutral-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-neutral-300">
              Certificate image *
            </label>

            <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-neutral-700 bg-black px-5 py-8 text-center transition hover:border-neutral-400">
              {image ? (
                <>
                  <ImageIcon size={28} className="text-green-400" />
                  <span className="text-sm text-white">{image.name}</span>
                  <span className="text-xs text-neutral-500">
                    {(image.size / 1024 / 1024).toFixed(2)} MB
                  </span>
                </>
              ) : (
                <>
                  <UploadCloud size={30} className="text-neutral-400" />
                  <span className="text-sm text-neutral-300">
                    Choose a certificate image
                  </span>
                  <span className="text-xs text-neutral-500">
                    JPG, PNG or WebP · Maximum 5 MB
                  </span>
                </>
              )}

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => setImage(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>

          <label className="flex cursor-pointer items-center gap-3 text-sm text-neutral-300">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="h-4 w-4 accent-white"
            />
            Publish this certificate immediately
          </label>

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
              {loading ? 'Uploading...' : 'Save certificate'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
