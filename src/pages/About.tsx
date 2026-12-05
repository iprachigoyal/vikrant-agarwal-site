import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Photo from '../components/Photo'
import { RecoveryChart, StreakChart } from '../components/RiskCharts'
import SocialLinks from '../components/SocialLinks'
import TradeDiagram from '../components/TradeDiagram'
import { site } from '../data/site'

export default function About() {
  useEffect(() => {
    document.title = `${site.name} | About`
  }, [])

  const [before, highlight, after] = site.headline

  return (
    <>
      <section className="container hero">
        <div className="hero__copy">
          <p className="eyebrow">
            {site.name} · {site.role}
          </p>
          <h1 className="display">
            {before}
            <em className="accent">{highlight}</em>
            {after}
          </h1>
          <p className="lead">{site.intro}</p>
          <div className="btn-row">
            <Link to="/contact" className="btn btn--primary">
              Get in touch
            </Link>
            <a href="#about" className="btn btn--ghost">
              About me
            </a>
          </div>
          <SocialLinks variant="inline" />
        </div>
        <Photo
          id={site.heroImage.id}
          alt={site.heroImage.alt}
          sizes="(max-width: 900px) 100vw, 460px"
          eager
        />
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

      <section id="about" className="container section split">
        <div className="split__head">
          <p className="eyebrow">About</p>
          <h2 className="title">The person behind the charts.</h2>
        </div>
        <div className="split__body">
          {site.about.paragraphs.map((p) => (
            <p key={p} className="body-lg">
              {p}
            </p>
          ))}
          <dl className="facts">
            {site.about.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="risk" className="container section risk">
        <div className="risk__head">
          <p className="eyebrow">The math</p>
          <h2 className="title">Why risk comes first.</h2>
          <p className="lead">
            Three pictures that explain most of my process. None of them needs a prediction.
          </p>
        </div>
        <TradeDiagram />
        <div className="risk__pair">
          <RecoveryChart />
          <StreakChart />
        </div>
      </section>

      <section id="approach" className="band">
        <div className="container section split">
          <div className="split__head">
            <p className="eyebrow">Approach</p>
            <h2 className="title">Four rules I don't break.</h2>
          </div>
          <ol className="rules">
            {site.principles.map((p, i) => (
              <li key={p.title} className="rule">
                <span className="rule__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="rule__title">{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="connect" className="container section split">
        <div className="split__head">
          <p className="eyebrow">Connect</p>
          <h2 className="title">Follow the work.</h2>
        </div>
        <SocialLinks />
      </section>

      <section className="container cta-wrap">
        <div className="cta">
          <div>
            <h2 className="title">Have a question or a collaboration in mind?</h2>
            <p className="cta__text">
              Workshops, speaking requests and partnerships all start with a message.
            </p>
          </div>
          <Link to="/contact" className="btn btn--light">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  )
}
