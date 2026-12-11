
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Navbar from './components/Navbar'
import SkillsStrip from './components/SkillsStrip'

import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'

import CategoryPage from './pages/CategoryPage'
import ProjectDetail from './pages/ProjectDetail'
function HomePage() {
  return (
    <>
      <Hero />
      <SkillsStrip />
      <About />
      <Projects />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:category" element={<CategoryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/projects/:category/:projectId" element={<ProjectDetail />}
/>
      </Routes>

    </BrowserRouter>
  )
}

export default App
