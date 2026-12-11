
import { motion } from 'motion/react'

const skills = [
  'EXCEL',
  'POWER BI',
  'SQL',
  'PYTHON',
  'DATA CLEANING',
  'DATA VISUALISATION',
]

export default function SkillsStrip() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#0b0b0b] py-8">

      <div className="mb-5 text-center text-[10px] font-medium tracking-[0.35em] text-neutral-600">
        TOOLS & TECHNOLOGIES
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 px-6 md:gap-x-16">

        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            className="text-sm font-medium tracking-[0.18em] text-neutral-500 transition-colors hover:text-white"
          >
            {skill}
          </motion.div>
        ))}

      </div>

    </section>
  )
}
