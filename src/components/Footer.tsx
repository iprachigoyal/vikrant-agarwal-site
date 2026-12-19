import { Link } from 'react-router-dom'
import { site } from '../data/site'

const year = new Date().getFullYear()

export default function Footer() {
  const { legal } = site

  return (
    <footer className="site-footer">
      <div className="container">
        <section className="disclaimer" aria-labelledby="disclaimer-title">
          <h2 id="disclaimer-title" className="eyebrow">
            Disclaimer
          </h2>
          <div className="disclaimer__body">
            <p>
              {legal.summary.join(' ')} {legal.sebiStatus} Please consult a SEBI registered adviser
              before making any investment decision.
            </p>
            <Link to="/disclaimer" className="text-link">
              Read the full disclaimer
            </Link>
          </div>
        </section>

        <div className="site-footer__inner">
          <div>
            <p className="site-footer__name">{site.name}</p>
            <p>&copy; {year} · Personal trading website</p>
          </div>
          <nav className="site-footer__links" aria-label="Footer">
            <Link to="/disclaimer" className="site-footer__link">
              Disclaimer
            </Link>
            <Link to="/contact" className="site-footer__link">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
