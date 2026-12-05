import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import About from './pages/About'
import Contact from './pages/Contact'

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
// into view. The motion itself is in index.css ("Motion").
function useReveal(pathname: string) {
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]:not(.is-visible)')
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'))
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
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
}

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
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
