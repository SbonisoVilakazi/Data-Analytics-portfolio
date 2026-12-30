
import { motion, useReducedMotion } from 'motion/react'

interface LoaderProps {
  label?: string
}

export default function Loader({
  label = 'Loading...',
}: LoaderProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      className="flex min-h-[220px] flex-col items-center justify-center gap-5"
      role="status"
      aria-live="polite"
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-neutral-800" />

        <motion.div
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-white"
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        <motion.div
          className="h-2 w-2 rounded-full bg-white"
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [1, 1.6, 1], opacity: [0.5, 1, 0.5] }
          }
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <p className="text-xs tracking-[0.2em] text-neutral-400">
        {label}
      </p>
    </div>
  )
}