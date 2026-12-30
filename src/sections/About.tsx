
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0b0b0b] px-6 py-20 sm:px-8 md:px-16 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center md:gap-16">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-6 text-xs tracking-[0.35em] text-neutral-500">
            02 / ABOUT ME
          </p>

          <h2 className="text-4xl font-semibold leading-tight md:text-6xl">
            Beyond the
            <br />
            <span className="text-neutral-500">Numbers.</span>
          </h2>

          <p className="mt-8 max-w-xl text-base leading-8 text-neutral-400">
            I am Sboniso Vilakazi, an IT student at Durban University
            of Technology with an interest in data analytics and
            technology.
          </p>

          <p className="mt-5 max-w-xl text-base leading-8 text-neutral-400">
            I work with data to uncover patterns, understand business
            problems and communicate findings through meaningful
            visualisations and analytical solutions.
          </p>

          <a
            href="#projects"
            className="mt-9 inline-flex items-center gap-3 text-sm text-white transition hover:text-neutral-400"
          >
            Explore my work
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 gap-3 sm:gap-4"
        >
          {[
            { number: '01', label: 'Data Analysis' },
            { number: '02', label: 'Data Visualisation' },
            { number: '03', label: 'Problem Solving' },
            { number: '04', label: 'Business Insights' },
          ].map((item) => (
            <div
              key={item.number}
              className="flex min-h-32 flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4 transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.04] sm:min-h-36 sm:p-6"
            >
              <span className="text-xs text-neutral-600">
                {item.number}
              </span>

              <h3 className="mt-6 text-xs font-medium leading-relaxed text-neutral-300 sm:mt-8 sm:text-sm">
                {item.label}
              </h3>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

