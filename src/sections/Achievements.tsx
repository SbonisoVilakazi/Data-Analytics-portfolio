import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Award } from 'lucide-react'

import AchievementCard from '../components/AchievementCard'
import {
  getPublishedAchievements,
  type AchievementWithImage,
} from '../lib/achievements'

const Achievements = () => {
  const [achievements, setAchievements] = useState<AchievementWithImage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    const loadAchievements = async () => {
      try {
        setLoading(true)
        setError(null)

        const data = await getPublishedAchievements()

        if (isMounted) {
          setAchievements(data)
        }
      } catch (err) {
        console.error('Failed to load achievements:', err)

        if (isMounted) {
          setError('Achievements could not be loaded. Please try again later.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadAchievements()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-black px-6 py-28 text-white md:px-16"
    >
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-white/[0.04] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3 text-sm uppercase tracking-[0.35em] text-neutral-500">
            <Award size={17} />
            <span>Recognition & Growth</span>
          </div>

          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Achievements<span className="text-neutral-600">.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-neutral-400 md:text-base">
            Certifications, accomplishments and milestones from my continuous
            journey in technology and data analytics.
          </p>
        </motion.div>

        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-5">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-800 border-t-white" />
            <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
              Loading achievements
            </p>
          </div>
        ) : error ? (
          <div className="py-16 text-center">
            <p className="text-sm text-neutral-400">{error}</p>
          </div>
        ) : achievements.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] px-6 py-16 text-center">
            <Award size={32} className="mx-auto mb-5 text-neutral-600" />
            <h3 className="text-lg font-medium">More milestones coming soon</h3>
            <p className="mt-3 text-sm text-neutral-500">
              Published certificates and achievements will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.12, 0.48),
                }}
              >
                <AchievementCard
                  achievement={achievement}
                  imageUrl={achievement.imageUrl}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Achievements
