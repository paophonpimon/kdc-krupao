import { useEffect } from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router-dom'
import SiteFooter from './components/layout/SiteFooter'
import SiteHeader from './components/layout/SiteHeader'
import AboutPage from './pages/AboutPage'
import ClassroomDetailPage from './pages/ClassroomDetailPage'
import ClassroomsPage from './pages/ClassroomsPage'
import DownloadsPage from './pages/DownloadsPage'
import HomePage from './pages/HomePage'
import LessonsPage from './pages/LessonsPage'
import LoginPage from './pages/LoginPage'
import MediaPage from './pages/MediaPage'
import NotFoundPage from './pages/NotFoundPage'
import VisualEditorPage from './pages/admin/VisualEditorPage'

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      window.requestAnimationFrame(() => {
        document.querySelector(location.hash)?.scrollIntoView({ block: 'start' })
      })
      return
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [location.pathname, location.search, location.hash])

  return null
}

function SiteLayout() {
  return (
    <div className="site-shell">
      <ScrollToTop />
      <SiteHeader />
      <Outlet />
      <SiteFooter />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="classrooms" element={<ClassroomsPage />} />
        <Route path="classrooms/:id" element={<ClassroomDetailPage />} />
        <Route path="lessons" element={<LessonsPage />} />
        <Route path="media" element={<MediaPage />} />
        <Route path="downloads" element={<DownloadsPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/admin/editor" element={<VisualEditorPage />} />
    </Routes>
  )
}

export default App
