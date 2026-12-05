import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import CandleChart from '../components/CandleChart'
import SocialLinks from '../components/SocialLinks'
import { site } from '../data/site'

export default function About() {
  useEffect(() => {
    document.title = `${site.name} | About`
  }, [])

  return (
    <>
      <section className="container hero">
        <div className="hero__copy">
          <p className="eyebrow">
            {site.name} / {site.role}
          </p>
          <h1 className="display">{site.headline}</h1>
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
        </div>
        <CandleChart />
      </section>

      <section aria-label="Highlights" className="band band--lined">
        <dl className="container stats">
          {site.stats.map((s) => (
            <div key={s.label} className="stat">
              <dt className="stat__label">{s.label}</dt>
              <dd className="stat__value">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="about" className="container section split">
        {site.about.portrait ? (
          <img className="portrait" src={site.about.portrait} alt={`Portrait of ${site.name}`} />
        ) : (
          <div className="portrait portrait--empty mono">[PORTRAIT OF VIKRANT]</div>
        )}
        <div className="split__copy">
          <p className="eyebrow">01 / About</p>
          <h2 className="title">The person behind the charts.</h2>
          {site.about.paragraphs.map((p) => (
            <p key={p} className="body-lg">
              {p}
            </p>
          ))}
          <ul className="chips mono">
            {site.about.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="approach" className="band band--tint band--lined">
        <div className="container section stack-lg">
          <div className="section-head">
            <p className="eyebrow">02 / Approach</p>
            <h2 className="title">Four rules I don't break.</h2>
          </div>
          <ol className="principles">
            {site.principles.map((p, i) => (
              <li key={p.title} className="principle">
                <span className="principle__num mono">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="principle__title">{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="connect" className="container section stack-lg">
        <div className="section-head">
          <p className="eyebrow">03 / Connect</p>
          <h2 className="title">Follow the work where you already scroll.</h2>
        </div>
        <SocialLinks variant="tiles" />
      </section>

      <section className="band band--tint band--top">
        <div className="container cta">
          <h2 className="title title--sm">Have a question or a collaboration in mind?</h2>
          <Link to="/contact" className="btn btn--primary">
            Go to contact page
          </Link>
        </div>
      </section>
    </>
  )
}
