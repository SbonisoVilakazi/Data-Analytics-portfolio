
import { motion } from 'motion/react'
import { Download } from 'lucide-react'

const bars = [15, 24, 32, 19, 38, 27, 42, 23, 34, 18, 29, 39, 22, 33, 16, 27]

export default function ResumeButton() {
  return (
    <motion.a
      href={`${import.meta.env.BASE_URL}resume.pdf`}
      download="Sboniso-Vilakazi-Resume.pdf"
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className="group relative flex w-fit items-center gap-5 overflow-hidden rounded-xl border border-emerald-400/30 bg-[#101815] px-5 py-4 transition-colors duration-300 hover:border-emerald-400/70 hover:bg-[#14221b]"
    >
      {/* Animated data bars */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-[3px] opacity-20">
        {bars.map((height, index) => (
          <motion.div
            key={index}
            className="w-1 rounded-full bg-emerald-400"
            animate={{
              height: [height * 0.45, height, height * 0.6],
              opacity: [0.35, 1, 0.45],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              delay: index * 0.07,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Moving signal */}
      <motion.div
        className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent"
        animate={{ x: ['-100%', '650%'] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <div className="relative z-10">
        <p className="text-[10px] font-medium tracking-[0.25em] text-emerald-400">
          CAREER DATA EXPORT
        </p>

        <p className="mt-1 text-sm font-semibold text-white">
          Download my resume
        </p>

        <p className="mt-1 text-[10px] tracking-wider text-neutral-500">
          PDF DOCUMENT
        </p>
      </div>

      <motion.div
        className="relative z-10 flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-400 text-black"
        whileHover={{ rotate: -8 }}
      >
        <Download size={20} />
      </motion.div>
    </motion.a>
  )
}

