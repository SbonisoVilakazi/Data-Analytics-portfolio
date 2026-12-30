
import { useEffect, useState } from 'react'
import { X, Maximize2, Award, ExternalLink } from 'lucide-react'
import type { Achievement } from '../types/achievement'

interface AchievementCardProps {
  achievement: Achievement
  imageUrl: string | null
}

function AchievementCard({
  achievement,
  imageUrl,
}: AchievementCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [isImageOpen, setIsImageOpen] = useState(false)

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsImageOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const formattedDate = achievement.achievement_date
    ? new Date(`${achievement.achievement_date}T00:00:00`).toLocaleDateString(
        'en-ZA',
        { year: 'numeric', month: 'long' }
      )
    : 'Date not specified'

  return (
    <>
      <article
        className="group w-full"
        style={{ perspective: '1200px' }}
        onMouseEnter={() => setIsFlipped(true)}
        onMouseLeave={() => setIsFlipped(false)}
      >
        <div
          className="relative h-[390px] w-full transition-transform duration-700"
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* FRONT */}
          <div
            className="absolute inset-0 overflow-hidden rounded-2xl border border-neutral-800 bg-[#111111]"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <button
              type="button"
              onClick={() => setIsImageOpen(true)}
              disabled={!imageUrl}
              aria-label={`Open certificate image: ${achievement.title}`}
              className="relative block h-[255px] w-full overflow-hidden bg-neutral-900 disabled:cursor-not-allowed"
            >
              {imageUrl ? (
                <>
                  <img
                    src={imageUrl}
                    alt={achievement.title}
                    className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-black/80 px-3 py-2 text-xs text-white">
                    <Maximize2 size={14} />
                    View certificate
                  </span>
                </>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-neutral-500">
                  <Award size={42} />
                  <span className="text-sm">Certificate image unavailable</span>
                </div>
              )}
            </button>

            <div className="p-5">
              <h3 className="line-clamp-2 text-lg font-semibold text-white">
                {achievement.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-400">
                {achievement.issuer}
              </p>
              <p className="mt-3 text-xs text-neutral-500">
                Hover to discover more
              </p>
            </div>
          </div>

          {/* BACK */}
          <div
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-700 bg-[#151515] p-6"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div>
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-700 bg-neutral-900">
                <Award size={22} />
              </div>

              <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                Achievement
              </p>

              <h3 className="mt-3 text-xl font-semibold text-white">
                {achievement.title}
              </h3>

              <p className="mt-2 text-sm text-neutral-400">
                Issued by {achievement.issuer}
              </p>

              <div className="mt-5">
                <p className="text-xs uppercase tracking-wider text-neutral-500">
                  About this achievement
                </p>
                <p className="mt-2 text-sm leading-6 text-neutral-300">
                  {achievement.caption}
                </p>
              </div>
            </div>

            <div>
              <p className="mb-4 text-xs text-neutral-500">
                {formattedDate}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {achievement.verification_url && (
                  <a
                    href={achievement.verification_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-white underline underline-offset-4 hover:text-neutral-300"
                  >
                    Verify achievement <ExternalLink size={14} />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setIsImageOpen(true)}
                  disabled={!imageUrl}
                  className="text-sm text-neutral-400 underline underline-offset-4 hover:text-white disabled:opacity-40"
                >
                  View certificate
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* FULL-SCREEN IMAGE VIEWER */}
      {isImageOpen && imageUrl && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate: ${achievement.title}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsImageOpen(false)
            }
          }}
        >
          <button
            type="button"
            onClick={() => setIsImageOpen(false)}
            aria-label="Close certificate viewer"
            className="absolute right-5 top-5 z-10 rounded-full border border-neutral-700 bg-neutral-900 p-3 text-white transition hover:bg-neutral-800"
          >
            <X size={22} />
          </button>

          <div className="flex max-h-full w-full max-w-6xl flex-col items-center">
            <img
              src={imageUrl}
              alt={achievement.title}
              className="max-h-[85vh] max-w-full rounded-lg object-contain"
            />

            <p className="mt-4 text-center text-sm text-neutral-300">
              {achievement.title} — {achievement.issuer}
            </p>
          </div>
        </div>
      )}
    </>
  )
}

export default AchievementCard
