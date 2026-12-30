
import { BarChart3, LockKeyhole } from 'lucide-react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 z-50 flex w-full items-center justify-between px-8 py-6 md:px-16">

      <a href="#home" className="flex items-center gap-2">
        <BarChart3 size={25} className="text-white" />

        <span className="text-lg font-semibold tracking-wide">
          SOBODE<span className="text-neutral-500">.</span>
        </span>
      </a>

      <div className="hidden items-center gap-10 text-sm text-neutral-400 md:flex">
        <a href="#home" className="transition hover:text-white">Home</a>
        <a href="#about" className="transition hover:text-white">About</a>
        <a href="#projects" className="transition hover:text-white">Projects</a>
        <a href="#achievements" className="transition hover:text-white">Achievements</a>
        <a href="#contact" className="transition hover:text-white">Contact</a>
      </div>

      <div className="flex items-center gap-3">

        <Link
          to="/admin/login"
          aria-label="Administrator login"
          title="Administrator login"
          className="group flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 text-neutral-400 transition duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-black hover:shadow-[0_8px_25px_rgba(255,255,255,0.12)]"
        >
          <LockKeyhole
            size={17}
            className="transition-transform duration-300 group-hover:rotate-12"
          />
        </Link>

        <a
          href="#projects"
          className="rounded-full border border-neutral-700 px-5 py-2 text-sm transition hover:border-white hover:bg-white hover:text-black"
        >
          Explore Work
        </a>

      </div>

    </nav>
  )
}

export default Navbar

