
import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

interface PageRevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

export default function PageReveal({
  children,
  delay = 0,
  className = '',
}: PageRevealProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 24, filter: 'blur(8px)' }
      }
      whileInView={
        shouldReduceMotion
          ? undefined
          : { opacity: 1, y: 0, filter: 'blur(0px)' }
      }
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}