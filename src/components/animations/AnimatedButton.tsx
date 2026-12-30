
import { motion, useReducedMotion } from 'motion/react'
import type { ComponentProps, ReactNode } from 'react'

interface AnimatedButtonProps
  extends Omit<ComponentProps<typeof motion.button>, 'children'> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'danger'
}

export default function AnimatedButton({
  children,
  variant = 'primary',
  className = '',
  disabled,
  type = 'button',
  ...props
}: AnimatedButtonProps) {
  const shouldReduceMotion = useReducedMotion()

  const variants = {
    primary: 'bg-white text-black hover:bg-neutral-200',
    secondary: 'border border-neutral-700 bg-neutral-900 text-white hover:bg-neutral-800',
    danger: 'border border-red-900 bg-red-950 text-red-300 hover:bg-red-900',
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={
        shouldReduceMotion || disabled
          ? undefined
          : { y: -3, scale: 1.02 }
      }
      whileTap={
        shouldReduceMotion || disabled
          ? undefined
          : { y: 1, scale: 0.97 }
      }
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
