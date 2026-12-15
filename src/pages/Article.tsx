import { Link, Navigate, useParams } from 'react-router-dom'
import { site } from '../data/site'
import { useTitle } from '../lib/useTitle'

export default function Article() {
  const { slug } = useParams()
  const article = site.insights.find((i) => i.slug === slug)
  useTitle(article?.title)
  if (!article) return <Navigate to="/insights" replace />

  return (
    <article className="container article">
      <Link to="/insights" className="back-link">
        &larr; All insights
      </Link>
      <p className="eyebrow">{article.category}</p>
      <h1 className="display">{article.title}</h1>
      <p className="lead">{article.summary}</p>
      <div className="prose">
        {article.body.length ? (
          article.body.map((p) => <p key={p}>{p}</p>)
        ) : (
          <p className="empty">The full article is coming soon.</p>
        )}
      </div>
    </article>
  )
}
