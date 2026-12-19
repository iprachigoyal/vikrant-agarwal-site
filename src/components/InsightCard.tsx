import { Link } from 'react-router-dom'
import Arrow from './Arrow'
import type { Insight } from '../data/site'

export default function InsightCard({ insight }: { insight: Insight }) {
  return (
    <article className="card" data-reveal>
      <p className="card__meta">{insight.category}</p>
      <h3 className="card__title">
        <Link to={`/insights/${insight.slug}`} className="card__stretch">
          {insight.title}
        </Link>
      </h3>
      <p className="card__text">{insight.summary}</p>
      <span className="card__link" aria-hidden="true">
        Read preview <Arrow />
      </span>
    </article>
  )
}
