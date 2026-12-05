import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import TrendChart from '../components/TrendChart'
import SocialLinks from '../components/SocialLinks'
import { site } from '../data/site'

export default function About() {
  useEffect(() => {
    document.title = `${site.name} | About`
  }, [])

  const [before, highlight, after] = site.headline

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <p className="pill">
            <span className="pill__dot" aria-hidden="true" />
            {site.name} · {site.role}
          </p>
          <h1 className="display">
            {before}
            <span className="accent">{highlight}</span>
            {after}
          </h1>
          <p className="lead">{site.intro}</p>
          <div className="btn-row">
            <Link to="/contact" className="btn btn--primary">
              Get in touch
            </Link>
            <a href="#connect" className="btn btn--ghost">
              Follow on social
            </a>
          </div>
          <SocialLinks variant="inline" />
          <TrendChart />
        </div>
      </section>

      <section aria-label="Highlights" className="container">
        <dl className="stats">
          {site.stats.map((s) => (
            <div key={s.label} className="stat">
              <dt className="stat__label">{s.label}</dt>
              <dd className="stat__value">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="about" className="container section about">
        <div className="about__head">
          <p className="eyebrow">About</p>
          <h2 className="title">The person behind the charts.</h2>
        </div>
        <div className="about__body">
          {site.about.paragraphs.map((p) => (
            <p key={p} className="body-lg">
              {p}
            </p>
          ))}
          <ul className="chips">
            {site.about.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="approach" className="band band--soft">
        <div className="container section stack-lg">
          <div className="section-head section-head--center">
            <p className="eyebrow">Approach</p>
            <h2 className="title">Four rules I don't break.</h2>
          </div>
          <ol className="principles">
            {site.principles.map((p, i) => (
              <li key={p.title} className="principle">
                <span className="principle__num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="principle__title">{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="connect" className="container section stack-lg">
        <div className="section-head section-head--center">
          <p className="eyebrow">Connect</p>
          <h2 className="title">Follow the work where you already scroll.</h2>
        </div>
        <SocialLinks variant="tiles" />
      </section>

      <section className="container cta-wrap">
        <div className="cta">
          <h2 className="title">Have a question or a collaboration in mind?</h2>
          <p className="cta__text">Workshops, speaking requests and partnerships all start with a message.</p>
          <Link to="/contact" className="btn btn--light">
            Go to contact page
          </Link>
        </div>
      </section>
    </>
  )
}
