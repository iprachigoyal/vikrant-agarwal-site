import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Clip from '../components/Clip'
import Photo from '../components/Photo'
import SocialLinks from '../components/SocialLinks'
import TradeDiagram from '../components/TradeDiagram'
import { site } from '../data/site'
import { imageUrl } from '../lib/asset'

export default function About() {
  useEffect(() => {
    document.title = `${site.name} | About`
  }, [])

  const [before, highlight, after] = site.headline
  const { media } = site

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
        <div className="photo-frame">
          {media.heroVideo ? (
            <Clip
              src={media.heroVideo}
              poster={imageUrl(site.heroImage.id)}
              label={site.heroImage.alt}
              className="photo"
            />
          ) : (
            <Photo
              id={site.heroImage.id}
              alt={site.heroImage.alt}
              sizes="(max-width: 900px) 100vw, 460px"
              eager
            />
          )}
        </div>
      </section>

      <section aria-label="Highlights" className="container">
        <dl className="stats stagger">
          {site.stats.map((s) => (
            <div key={s.label} className="stat" data-reveal>
              <dt className="stat__label">{s.label}</dt>
              <dd className="stat__value">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="about" className="container section split">
        <div className="split__head" data-reveal>
          <p className="eyebrow">About</p>
          <h2 className="title">The person behind the charts.</h2>
          {media.aboutVideo && <Clip src={media.aboutVideo} />}
        </div>
        <div className="split__body" data-reveal>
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

      <section id="approach" className="band">
        <div className="container section approach">
          <div className="split">
            <div className="split__head" data-reveal>
              <p className="eyebrow">Approach</p>
              <h2 className="title">Know the exit before the entry.</h2>
              {media.approachVideo && <Clip src={media.approachVideo} />}
            </div>
            <TradeDiagram />
          </div>
          <ol className="rules stagger">
            {site.principles.map((p, i) => (
              <li key={p.title} className="rule" data-reveal>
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
        <div className="split__head" data-reveal>
          <p className="eyebrow">Connect</p>
          <h2 className="title">Follow the work.</h2>
        </div>
        <SocialLinks />
      </section>

      <section className="container cta-wrap">
        <div className={media.ctaVideo ? 'cta cta--media' : 'cta'} data-reveal>
          {media.ctaVideo && <Clip src={media.ctaVideo} className="cover-bg" />}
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
