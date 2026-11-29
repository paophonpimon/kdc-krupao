import { lazy, Suspense, useEffect } from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router-dom'
import './styles/bento.css'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import SiteFooter from './components/layout/SiteFooter'
import SiteHeader from './components/layout/SiteHeader'
import { AuthProvider } from './context/AuthContext'
import HomePage from './pages/HomePage'

// Code-split secondary & admin routes for fast initial student page loads
const ClassroomsPage = lazy(() => import('./pages/ClassroomsPage'))
const ClassroomDetailPage = lazy(() => import('./pages/ClassroomDetailPage'))
const LessonsPage = lazy(() => import('./pages/LessonsPage'))
const MediaPage = lazy(() => import('./pages/MediaPage'))
const DownloadsPage = lazy(() => import('./pages/DownloadsPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const DynamicPageView = lazy(() => import('./pages/DynamicPageView'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'))
const VisualEditorPage = lazy(() => import('./pages/admin/VisualEditorPage'))

function PageFallback() {
  return (
    <div className="sub-bento-page" aria-busy="true">
      <div className="bento-card sub-empty-card">
        <strong>กำลังโหลดหน้าเว็บ...</strong>
      </div>
    </div>
  )
}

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
  const location = useLocation()

  return (
    <div className="site-shell">
      <ScrollToTop />
      <SiteHeader />
      <div key={location.pathname} className="page-transition-stage">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </div>
      <SiteFooter />
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<HomePage />} />
            <Route path="classrooms" element={<ClassroomsPage />} />
            <Route path="classrooms/:id" element={<ClassroomDetailPage />} />
            <Route path="lessons" element={<LessonsPage />} />
            <Route path="media" element={<MediaPage />} />
            <Route path="downloads" element={<DownloadsPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="p/:slug" element={<DynamicPageView />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin/editor"
            element={
              <ProtectedRoute>
                <VisualEditorPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </AuthProvider>
  )
}

export default App
