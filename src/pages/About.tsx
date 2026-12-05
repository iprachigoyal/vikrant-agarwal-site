import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Clip from '../components/Clip'
import ScrollStory from '../components/ScrollStory'
import SocialLinks from '../components/SocialLinks'
import { site } from '../data/site'

export default function About() {
  useEffect(() => {
    document.title = `${site.name} | About`
  }, [])

  const { media } = site

  return (
    <>
      <ScrollStory />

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

      <section id="connect" className="band">
        <div className="container section split">
          <div className="split__head" data-reveal>
            <p className="eyebrow">Connect</p>
            <h2 className="title">Follow the work.</h2>
          </div>
          <SocialLinks />
        </div>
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
