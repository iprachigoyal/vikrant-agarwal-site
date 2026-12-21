import { Link } from 'react-router-dom'
import Arrow from '../components/Arrow'
import HeroChart from '../components/HeroChart'
import InsightCard from '../components/InsightCard'
import ScrollStory from '../components/ScrollStory'
import { site } from '../data/site'
import { useInsights } from '../lib/insights'
import { supabase } from '../lib/supabase'
import { useTitle } from '../lib/useTitle'

export default function Home() {
  useTitle()
  const { craft } = site.home
  const { data: insights } = useInsights()

  return (
    <>
      <ScrollStory />

      <section className="container section craft">
        <div className="craft__copy" data-reveal>
          <p className="eyebrow">{craft.eyebrow}</p>
          <h2 className="title">{craft.title}</h2>
          <ol className="craft__steps">
            {craft.steps.map((step, i) => (
              <li key={step.title}>
                <span className="craft__num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <figure className="panel craft__art" data-reveal>
          <HeroChart />
          <figcaption className="micro">Illustration · not market data</figcaption>
        </figure>
      </section>

      {insights.length > 0 && (
        <section className="container section section--rule">
          <div className="section-head" data-reveal>
            <h2 className="title">From the trading journal.</h2>
            <Link to="/insights" className="text-link">
              All insights <Arrow />
            </Link>
          </div>
          <div className="cards stagger">
            {insights.slice(0, 3).map((i) => (
              <InsightCard key={i.slug} insight={i} />
            ))}
          </div>
          {!supabase && (
            <p className="fine-print">Illustrative editorial previews for the website concept.</p>
          )}
        </section>
      )}

      <section className="container section--tight">
        <div className="panel cta" data-reveal>
          <div>
            <p className="eyebrow eyebrow--muted">The learning library</p>
            <h2 className="title">Good ideas are worth sharing.</h2>
            <p className="cta__text">Books, traders and resources for the curious market student.</p>
          </div>
          <div className="btn-row">
            <Link to="/recommended-reads" className="btn btn--primary">
              Recommended reads <Arrow />
            </Link>
            <Link to="/resources" className="btn btn--ghost">
              Other resources <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
