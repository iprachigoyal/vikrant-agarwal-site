import { Link } from 'react-router-dom'
import { site } from '../data/site'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__name">{site.name}</p>
          <p>&copy; {year} · Personal trading website</p>
          <p>
            <Link to="/contact" className="site-footer__link">
              Contact
            </Link>
          </p>
        </div>
        <div className="site-footer__legal">
          <p>{site.legal.disclaimer}</p>
          <p>SEBI registration: {site.legal.sebi}</p>
        </div>
      </div>
    </footer>
  )
}
