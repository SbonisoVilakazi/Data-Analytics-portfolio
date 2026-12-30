
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom'

import Navbar from './components/Navbar'
import SkillsStrip from './components/SkillsStrip'

import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'

import CategoryPage from './pages/CategoryPage'
import ProjectDetail from './pages/ProjectDetail'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'

function HomePage() {
  return (
    <>
      <Hero />
      <SkillsStrip />
      <About />
      <Projects />
      <Achievements />
      <Contact />
    </>
  )
}

function AppContent() {
  const location = useLocation()

  const isAdminRoute = location.pathname.startsWith('/admin')

  return (
    <>
      {!isAdminRoute && <Navbar />}

      <Routes>
        {/* Public portfolio */}
        <Route path="/" element={<HomePage />} />

        <Route
          path="/projects/:category"
          element={<CategoryPage />}
        />

        <Route
          path="/projects/:category/:projectId"
          element={<ProjectDetail />}
        />

        {/* Admin */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        {/* Unknown routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App


