
import { BarChart3 } from 'lucide-react'

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 z-50 flex w-full items-center justify-between px-8 py-6 md:px-16">

      <a href="#" className="flex items-center gap-2">
        <BarChart3 size={25} className="text-white" />
        <span className="text-lg font-semibold tracking-wide">
          SOBODE<span className="text-neutral-500">.</span>
        </span>
      </a>

      <div className="hidden items-center gap-10 text-sm text-neutral-400 md:flex">
        <a href="#home" className="transition hover:text-white">Home</a>
        <a href="#about" className="transition hover:text-white">About</a>
        <a href="#projects" className="transition hover:text-white">Projects</a>
        <a href="#contact" className="transition hover:text-white">Contact</a>
      </div>

      <a
        href="#projects"
        className="rounded-full border border-neutral-700 px-5 py-2 text-sm transition hover:border-white hover:bg-white hover:text-black"
      >
        Explore Work
      </a>

    </nav>
  )
}

export default Navbar
