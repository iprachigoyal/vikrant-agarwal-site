import { Link, useParams } from 'react-router-dom'
import Markdown from '../components/Markdown'
import { useInsight } from '../lib/insights'
import { useTitle } from '../lib/useTitle'

const date = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Article() {
  const { slug } = useParams()
  const { data: article, loading, error } = useInsight(slug)
  useTitle(article?.title)

  if (loading || error || !article) {
    return (
      <div className="container article">
        <Link to="/insights" className="back-link">
          &larr; All insights
        </Link>
        <p className="empty">
          {loading ? 'Loading…' : (error ?? 'This article does not exist or is no longer published.')}
        </p>
      </div>
    )
  }

  return (
    <article className="container article">
      <Link to="/insights" className="back-link">
        &larr; All insights
      </Link>
      <p className="eyebrow">
        {article.category}
        {article.publishedAt && <span className="article__date"> · {date(article.publishedAt)}</span>}
      </p>
      <h1 className="display">{article.title}</h1>
      {article.summary && <p className="lead">{article.summary}</p>}
      {article.body.trim() ? (
        <Markdown source={article.body} className="prose article__body" />
      ) : (
        <div className="prose article__body">
          <p className="empty">The full article is coming soon.</p>
        </div>
      )}
    </article>
  )
}
