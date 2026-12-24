import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/va-logo.svg'
import { site } from '../data/site'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Me' },
  { to: '/insights', label: 'Trading Insights' },
  { to: '/recommended-reads', label: 'Recommended Reads' },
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
          <img className="brand__mark" src={logo} alt="" width="46" height="46" />
          <span className="brand__name">{site.name}</span>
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
