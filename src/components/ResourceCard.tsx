import Arrow from './Arrow'
import type { Resource } from '../data/site'

export default function ResourceCard({ resource: r }: { resource: Resource }) {
  const onAmazon = /(^|\.)amazon\./.test(hostOf(r.url))
  return (
    <article className="card" data-reveal>
      <p className="card__meta">
        {r.kind} / {r.meta}
      </p>
      <h3 className="card__title">
        {r.url ? (
          <a href={r.url} target="_blank" rel="noopener noreferrer" className="card__stretch">
            {r.title}
          </a>
        ) : (
          r.title
        )}
      </h3>
      <p className="card__text">{r.summary}</p>
      {r.url ? (
        <span className="card__link" aria-hidden="true">
          {onAmazon ? 'View on Amazon' : 'Visit website'} <Arrow />
        </span>
      ) : (
        <span className="card__note">{r.kind === 'Books' ? 'Reading suggestion' : 'Link coming soon'}</span>
      )}
    </article>
  )
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname
  } catch {
    return ''
  }
}
