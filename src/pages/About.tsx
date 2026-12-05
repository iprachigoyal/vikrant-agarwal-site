import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Photo from '../components/Photo'
import TrendChart from '../components/TrendChart'
import SocialLinks from '../components/SocialLinks'
import { site } from '../data/site'

export default function About() {
  useEffect(() => {
    document.title = `${site.name} | About`
  }, [])

  const [before, highlight, after] = site.headline
  const { images } = site

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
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
          </div>

          <div className="hero__media">
            <Photo
              id={images.hero.id}
              alt={images.hero.alt}
              sizes="(max-width: 900px) 100vw, 480px"
              eager
            />
            <p className="float-chip">
              <span className="pill__dot" aria-hidden="true" />
              Process over prediction
            </p>
            <TrendChart floating />
          </div>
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
        <figure className="media">
          <Photo
            id={images.about.id}
            alt={images.about.alt}
            sizes="(max-width: 900px) 100vw, 440px"
          />
          <figcaption className="media__tag">{images.about.caption}</figcaption>
        </figure>
        <div className="about__body">
          <p className="eyebrow">About</p>
          <h2 className="title">The person behind the charts.</h2>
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
        <div className="container section approach">
          <div className="approach__side">
            <div className="section-head">
              <p className="eyebrow">Approach</p>
              <h2 className="title">Four rules I don't break.</h2>
            </div>
            <Photo
              id={images.approach.id}
              alt={images.approach.alt}
              sizes="(max-width: 900px) 100vw, 440px"
            />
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
          <Photo id={images.skyline.id} alt="" sizes="100vw" className="cover-bg" />
          <h2 className="title">Have a question or a collaboration in mind?</h2>
          <p className="cta__text">
            Workshops, speaking requests and partnerships all start with a message.
          </p>
          <Link to="/contact" className="btn btn--light">
            Go to contact page
          </Link>
        </div>
      </section>
    </>
  )
}
