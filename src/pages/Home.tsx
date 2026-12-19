import { Link } from 'react-router-dom'
import Arrow from '../components/Arrow'
import HeroChart from '../components/HeroChart'
import InsightCard from '../components/InsightCard'
import { site } from '../data/site'
import { useTitle } from '../lib/useTitle'

export default function Home() {
  useTitle()
  const [line1, line2] = site.home.headline

  return (
    <>
      <section className="container hero">
        <div className="hero__copy">
          <p className="eyebrow">{site.home.eyebrow}</p>
          <h1 className="display display--xl">
            {line1}
            <br />
            <em className="accent">{line2}</em>
          </h1>
          <p className="lead">{site.home.intro}</p>
          <div className="btn-row">
            <Link to="/insights" className="btn btn--primary">
              Explore trading insights <Arrow />
            </Link>
            <Link to="/about" className="btn btn--ghost">
              About me
            </Link>
          </div>
        </div>
        <figure className="panel hero__art">
          <p className="eyebrow">The craft of trading</p>
          <HeroChart />
          <figcaption>
            <span className="micro">Illustration · not market data</span>
            <span className="hero__motto">{site.motto}</span>
          </figcaption>
        </figure>
      </section>

      <section className="container section section--rule">
        <div className="section-head" data-reveal>
          <h2 className="title">From the trading journal.</h2>
          <Link to="/insights" className="text-link">
            All insights <Arrow />
          </Link>
        </div>
        <div className="cards stagger">
          {site.insights.slice(0, 3).map((i) => (
            <InsightCard key={i.slug} insight={i} />
          ))}
        </div>
        <p className="fine-print">Illustrative editorial previews for the website concept.</p>
      </section>

      <section className="container section--tight">
        <div className="panel cta" data-reveal>
          <div>
            <p className="eyebrow eyebrow--muted">The learning library</p>
            <h2 className="title">Good ideas are worth sharing.</h2>
            <p className="cta__text">Books, traders and resources for the curious market student.</p>
          </div>
          <Link to="/resources" className="btn btn--ghost">
            Explore resources <Arrow />
          </Link>
        </div>
      </section>
    </>
  )
}
