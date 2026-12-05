import { Link, NavLink } from 'react-router-dom'
import { site } from '../data/site'

export default function Header() {
  return (
    <header className="site-header">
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
