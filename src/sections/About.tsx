
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0b0b0b] px-8 py-32 md:px-16"
    >
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2 md:items-center">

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
          className="grid grid-cols-2 gap-4"
        >
          {[
            { number: '01', label: 'Data Analysis' },
            { number: '02', label: 'Data Visualisation' },
            { number: '03', label: 'Problem Solving' },
            { number: '04', label: 'Business Insights' },
          ].map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-white/30"
            >
              <span className="text-xs text-neutral-600">
                {item.number}
              </span>

              <h3 className="mt-8 text-sm font-medium text-neutral-300">
                {item.label}
              </h3>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
