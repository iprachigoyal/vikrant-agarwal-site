import PageHead from '../components/PageHead'
import { site } from '../data/site'
import { useTitle } from '../lib/useTitle'

export default function About() {
  useTitle('About Me')
  const { about } = site

  return (
    <>
      <PageHead eyebrow="01 / About me" title={`${site.name}.`} lead={about.tagline} />

      <section className="container about">
        <div className="prose" data-reveal>
          <p className="prose__intro">{about.intro}</p>
          {about.sections.map((s) => (
            <div key={s.title}>
              <h2>{s.title}</h2>
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ))}
          <blockquote className="pull">{site.motto}</blockquote>
          <p className="signature">{site.name}</p>
        </div>

        <aside className="panel values" aria-labelledby="values-title" data-reveal>
          <p className="eyebrow">My trading philosophy</p>
          <h2 id="values-title" className="values__title">
            What I value.
          </h2>
          <p className="values__intro">{about.philosophyIntro}</p>
          <dl>
            {about.principles.map((p) => (
              <div key={p.title} className="values__item">
                <dt>{p.title}</dt>
                <dd>{p.body}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>
    </>
  )
}
