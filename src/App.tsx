import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { lazy, Suspense, useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import About from './pages/About'
import Article from './pages/Article'
import Contact from './pages/Contact'
import Disclaimer from './pages/Disclaimer'
import Home from './pages/Home'
import Insights from './pages/Insights'
import RecommendedReads from './pages/RecommendedReads'
import Resources from './pages/Resources'

// Smooth, weighted scrolling for mouse wheels and trackpads (Lenis). It also
// handles the jump to the top on a page change and the glide to #anchors.
// Touch screens keep their native scrolling, and visitors with "reduce motion"
// on get plain browser scrolling.
function useSmoothScroll(pathname: string) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const headerOffset = () =>
      -(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 73)
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      wheelMultiplier: 0.9,
      anchors: { offset: headerOffset() },
    })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
  }, [pathname])
}

// Adds .is-visible to every [data-reveal] element the first time it scrolls
// into view, including ones added later (for example after a filter change).
// The motion itself is in index.css ("Motion").
function useReveal(pathname: string) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    const scan = () =>
      document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => observer.observe(el))
    scan()
    const main = document.getElementById('main')
    const mutations = new MutationObserver(scan)
    if (main) mutations.observe(main, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [pathname])
}

// The admin pages load only when someone opens /admin.
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'))
const AdminList = lazy(() => import('./pages/admin/AdminList'))
const AdminEditor = lazy(() => import('./pages/admin/AdminEditor'))
const AdminResources = lazy(() => import('./pages/admin/AdminResources'))
const AdminResourceEditor = lazy(() => import('./pages/admin/AdminResourceEditor'))

export default function App() {
  const { pathname } = useLocation()
  useSmoothScroll(pathname)
  useReveal(pathname)

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      {/* The key restarts the page-in animation on every route change. */}
      <main id="main" key={pathname} className="page">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:slug" element={<Article />} />
            <Route path="/recommended-reads" element={<RecommendedReads />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminList />} />
              <Route path="new" element={<AdminEditor />} />
              <Route path="edit/:id" element={<AdminEditor />} />
              <Route path="resources" element={<AdminResources />} />
              <Route path="resources/new" element={<AdminResourceEditor />} />
              <Route path="resources/edit/:id" element={<AdminResourceEditor />} />
            </Route>
            <Route path="/disclaimer" element={<Disclaimer />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
