import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { site } from '../data/site'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Me' },
  { to: '/insights', label: 'Trading Insights' },
  { to: '/resources', label: 'Other Resources' },
]

export default function Header() {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  // Publish the header's height as --header-h for anchor offsets.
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
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark" aria-hidden="true">
            {site.initials}.
          </span>
          <span className="brand__text">
            <span className="brand__name">{site.name}</span>
            <span className="brand__role">{site.role}</span>
          </span>
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="visually-hidden">Menu</span>
          <span aria-hidden="true" />
        </button>
        <nav id="primary-nav" aria-label="Primary" className={open ? 'nav is-open' : 'nav'}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className="nav__link" onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
