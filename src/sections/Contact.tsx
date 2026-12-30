import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  Mail,
  BriefcaseBusiness,
  Camera,
  MessageCircle,
  Music2,
  ArrowUpRight,
  Send,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

const FORM_ENDPOINT = 'https://formspree.io/f/meakrwan'

const socialLinks = [
  {
    name: 'LinkedIn',
    description: 'Professional network',
    icon: BriefcaseBusiness,
    url: 'https://www.linkedin.com/in/sboniso-vilakazi-ba1a32416/',
    className: 'hover:border-blue-400/50 hover:shadow-blue-500/10',
  },
  {
    name: 'Instagram',
    description: 'Follow my journey',
    icon: Camera,
    url: 'https://www.instagram.com/sobode02/',
    className: 'hover:border-pink-400/50 hover:shadow-pink-500/10',
  },
  {
    name: 'WhatsApp',
    description: 'Chat with me directly',
    icon: MessageCircle,
    url: 'https://wa.me/27655197203?text=Hello%20Sboniso%2C%20I%20visited%20your%20portfolio.',
    className: 'hover:border-green-400/50 hover:shadow-green-500/10',
  },
  {
    name: 'TikTok',
    description: 'Find me on TikTok',
    icon: Music2,
    url: 'https://www.tiktok.com/@sobode02',
    className: 'hover:border-neutral-400/50 hover:shadow-white/10',
  },
]

const Contact = () => {
  const [formOpen, setFormOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setSubmitting(true)
    setError('')
    setSuccess(false)

    const form = event.currentTarget
    const formData = new FormData(form)
    const subject = String(formData.get('subject') || 'Portfolio enquiry')

    formData.append('_subject', subject)

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        const result = await response.json().catch(() => null)
        const message = result?.errors?.map(
          (item: { message: string }) => item.message
        ).join(', ')

        throw new Error(message || 'Your message could not be submitted. Please try again.')
      }

      setSuccess(true)
      form.reset()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-black px-6 py-28 text-white md:px-16"
    >
      <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-white/[0.035] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.4em] text-neutral-500">
            Let's Connect
          </p>

          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Let's create something
            <span className="block text-neutral-500">remarkable.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-neutral-400 md:text-base">
            Have a project, opportunity or idea? I'd love to hear from you.
            Let's start a conversation.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {socialLinks.map((social, index) => {
            const Icon = social.icon

            return (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{
                  y: -10,
                  rotateX: 5,
                  rotateY: -5,
                  scale: 1.025,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className={`group relative flex min-h-52 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-neutral-900 to-black p-7 shadow-xl transition-colors duration-500 ${social.className}`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="flex items-start justify-between">
                  <motion.div
                    whileHover={{ rotateY: 180, scale: 1.15 }}
                    transition={{ duration: 0.6 }}
                    className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
                  >
                    <Icon size={27} strokeWidth={1.6} />
                  </motion.div>

                  <ArrowUpRight
                    size={19}
                    className="text-neutral-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                  />
                </div>

                <div>
                  <h3 className="text-xl font-semibold">{social.name}</h3>
                  <p className="mt-2 text-sm text-neutral-500">
                    {social.description}
                  </p>
                </div>

                <div className="absolute -bottom-16 -right-12 h-36 w-36 rounded-full bg-white/[0.025] blur-2xl transition-all duration-500 group-hover:bg-white/[0.08]" />
              </motion.a>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black p-7 md:p-12"
        >
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-neutral-500">
                Direct communication
              </p>

              <h3 className="text-3xl font-semibold md:text-4xl">
                Have something
                <span className="block text-neutral-500">to discuss?</span>
              </h3>

              <p className="mt-5 max-w-md text-sm leading-7 text-neutral-400">
                Send me an email through the contact form. Whether it's a
                collaboration, job opportunity or just a conversation,
                your message is welcome.
              </p>

              <p className="mt-6 text-sm text-neutral-500">
                SOMKHATHYJADEN@GMAIL.COM
              </p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <motion.button
                type="button"
                onClick={() => {
                  setFormOpen(!formOpen)
                  setSuccess(false)
                  setError('')
                }}
                whileHover={{ scale: 1.06, rotateY: 12, rotateX: -8 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 220, damping: 15 }}
                className="group relative flex h-40 w-40 items-center justify-center rounded-3xl border border-white/15 bg-white/[0.04] shadow-[0_20px_80px_rgba(255,255,255,0.04)]"
                style={{ perspective: 800, transformStyle: 'preserve-3d' }}
              >
                <motion.div
                  animate={{
                    y: formOpen ? -12 : [0, -9, 0],
                    rotateZ: formOpen ? -8 : 0,
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: formOpen ? 0 : Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <Mail
                    size={76}
                    strokeWidth={1}
                    className="text-white transition-colors duration-300 group-hover:text-neutral-300"
                  />
                </motion.div>

                <motion.div
                  className="absolute -inset-3 -z-10 rounded-[2rem] border border-white/10"
                  animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </motion.button>

              <p className="mt-7 text-sm font-medium tracking-wide">
                {formOpen ? 'Close email form' : 'Send me an email'}
              </p>

              <p className="mt-2 text-xs text-neutral-500">
                Click the envelope to get started
              </p>
            </div>
          </div>

          <AnimatePresence>
            {formOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: 25 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: 20 }}
                transition={{ duration: 0.5 }}
                className="mt-12 overflow-hidden border-t border-white/10 pt-10"
              >
                <div className="mx-auto max-w-2xl">
                  <div className="mb-8 flex items-center justify-between">
                    <div>
                      <h4 className="text-2xl font-semibold">Write a message</h4>
                      <p className="mt-2 text-sm text-neutral-500">
                        I'll get back to you as soon as possible.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setFormOpen(false)}
                      aria-label="Close contact form"
                      className="rounded-full border border-white/10 p-2 text-neutral-400 transition hover:bg-white hover:text-black"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {success ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className="rounded-2xl border border-green-500/20 bg-green-500/[0.06] p-10 text-center"
                    >
                      <motion.div
                        initial={{ y: 15, rotate: -15 }}
                        animate={{ y: 0, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 180 }}
                      >
                        <CheckCircle2
                          size={48}
                          className="mx-auto text-green-400"
                        />
                      </motion.div>

                      <h4 className="mt-5 text-xl font-semibold">
                        Message submitted successfully!
                      </h4>

                      <p className="mt-3 text-sm text-neutral-400">
                        Thank you for reaching out. Your message has been
                        submitted and I'll be in touch.
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          setSuccess(false)
                          setFormOpen(false)
                        }}
                        className="mt-7 rounded-full border border-white/15 px-6 py-3 text-sm transition hover:bg-white hover:text-black"
                      >
                        Done
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="contact-name" className="mb-2 block text-xs text-neutral-400">
                            Your name
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            maxLength={100}
                            placeholder="John Doe"
                            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm outline-none transition placeholder:text-neutral-600 focus:border-white/40"
                          />
                        </div>

                        <div>
                          <label htmlFor="contact-email" className="mb-2 block text-xs text-neutral-400">
                            Your email
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            maxLength={254}
                            placeholder="john@example.com"
                            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm outline-none transition placeholder:text-neutral-600 focus:border-white/40"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-subject" className="mb-2 block text-xs text-neutral-400">
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          name="subject"
                          type="text"
                          required
                          maxLength={150}
                          placeholder="What would you like to discuss?"
                          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm outline-none transition placeholder:text-neutral-600 focus:border-white/40"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-message" className="mb-2 block text-xs text-neutral-400">
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          required
                          minLength={10}
                          maxLength={5000}
                          rows={5}
                          placeholder="Write your message here..."
                          className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm outline-none transition placeholder:text-neutral-600 focus:border-white/40"
                        />
                      </div>

                      <input
                        type="text"
                        name="_gotcha"
                        tabIndex={-1}
                        autoComplete="off"
                        className="hidden"
                        aria-hidden="true"
                      />

                      {error && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.06] p-4 text-sm text-red-300"
                        >
                          <AlertCircle size={18} className="mt-0.5 shrink-0" />
                          {error}
                        </motion.div>
                      )}

                      <motion.button
                        type="submit"
                        disabled={submitting}
                        whileHover={!submitting ? { scale: 1.02 } : {}}
                        whileTap={!submitting ? { scale: 0.97 } : {}}
                        className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {submitting ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/20 border-t-black" />
                            Sending message...
                          </>
                        ) : (
                          <>
                            <Send size={17} />
                            Send Message
                          </>
                        )}
                      </motion.button>

                      <p className="text-center text-xs text-neutral-600">
                        Your message is securely submitted through Formspree.
                      </p>
                    </form>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <footer className="mt-20 border-t border-white/10 pt-10 pb-6">
          <div className="flex flex-col items-center gap-7">
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
              Connect with me
            </p>

            <div className="flex items-center justify-center gap-5">
              {socialLinks
                .filter((social) =>
                  ['LinkedIn', 'Instagram', 'TikTok'].includes(social.name)
                )
                .map((social) => {
                  const Icon = social.icon

                  return (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Connect with me on ${social.name}`}
                      title={social.name}
                      whileHover={{ y: -5, scale: 1.12, rotate: 3 }}
                      whileTap={{ scale: 0.92 }}
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-neutral-400 transition-colors duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white"
                    >
                      <Icon size={21} strokeWidth={1.7} />
                    </motion.a>
                  )
                })}
            </div>

            <p className="text-xs tracking-wide text-neutral-600">
              © {new Date().getFullYear()} Sboniso Vilakazi. All rights reserved.
            </p>

            <a
              href="#home"
              className="text-xs text-neutral-500 transition hover:text-white"
            >
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}

export default Contact


