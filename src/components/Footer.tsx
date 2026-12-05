import { site } from '../data/site'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__row">
          <span>
            &copy; {year} {site.name}. All rights reserved.
          </span>
          <span className="mono">SEBI registration: {site.legal.sebi}</span>
        </div>
        <p className="site-footer__disclaimer">Disclaimer: {site.legal.disclaimer}</p>
      </div>
    </footer>
  )
}
