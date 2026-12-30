
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Portrait3D from '../components/Portrait3D'
import ResumeButton from '../components/ResumeButton'
import { motion } from 'motion/react'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-start justify-center gap-8 overflow-hidden bg-[#080808] px-6 py-28 md:flex-row md:items-center md:justify-start md:gap-0 md:px-16 md:py-0"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[150px]" />

      {/* Introduction */}
      <motion.div
        className="relative z-10 w-full max-w-3xl md:w-[52%]"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 1,
          ease: 'easeOut',
          delay: 0.3,
        }}
      >
        <p className="mb-6 text-sm uppercase tracking-[0.35em] text-neutral-500">
          Data Analytics Portfolio
        </p>

        <h1 className="text-5xl font-semibold leading-tight tracking-tight md:text-8xl">
          Turning Data
          <br />
          Into <span className="text-neutral-500">Insights.</span>
        </h1>

        <p className="mt-8 max-w-xl text-base leading-8 text-neutral-400 md:text-lg">
          I'm Sboniso Vilakazi, a Data Analyst focused on transforming
          complex data into meaningful insights through analytical
          thinking, technology and visual storytelling.
        </p>

        {/* Main actions */}
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <a
            href="#projects"
            className="flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition hover:bg-neutral-300"
          >
            Explore Projects
            <ArrowUpRight size={18} />
          </a>

          <a
            href="#about"
            className="text-sm text-neutral-400 transition hover:text-white"
          >
            More About Me
          </a>
        </div>

        {/* Animated Resume Download */}
        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <ResumeButton />
        </motion.div>
      </motion.div>

      {/* 3D Portrait */}
      <motion.div
        className="pointer-events-auto relative z-0 mt-4 block w-full md:absolute md:right-0 md:top-1/2 md:z-20 md:mt-0 md:w-[44%] md:-translate-y-1/2"
        initial={{ opacity: 0, x: 80, scale: 0.85 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{
          duration: 1.2,
          ease: 'easeOut',
          delay: 0.5,
        }}
      >
        <Portrait3D />
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-8 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-neutral-600 md:left-16">
        <ArrowDown size={15} />
        Scroll to explore
      </div>

      <div className="absolute bottom-10 right-8 text-xs tracking-widest text-neutral-700 md:right-16">
        01 / INTRODUCTION
      </div>
    </section>
  )
}

export default Hero




