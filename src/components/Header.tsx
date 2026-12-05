import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { site } from '../data/site'

export default function Header() {
  const ref = useRef<HTMLElement>(null)

  // Publish the header's height as --header-h, so the scroll story can sit
  // underneath it and still fill the screen exactly.
  useEffect(() => {
    const header = ref.current
    if (!header) return
    const publish = () =>
      document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`)
    publish()
    const observer = new ResizeObserver(publish)
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  return (
    <header ref={ref} className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand">
          <span className="brand__mark" aria-hidden="true">
            {site.initials}
          </span>
          <span className="brand__name">{site.name}</span>
        </Link>
        <nav aria-label="Primary" className="nav">
          <NavLink to="/" end className="nav__link">
            About
          </NavLink>
          <NavLink to="/contact" className="nav__link">
            Contact
          </NavLink>
          <Link to="/contact" className="btn btn--primary btn--sm">
            Get in touch
          </Link>
        </nav>
      </div>
    </header>
  )
}
