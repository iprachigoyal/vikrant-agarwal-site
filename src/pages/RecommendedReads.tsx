import { Link } from 'react-router-dom'
import BookCard from '../components/BookCard'
import PageHead from '../components/PageHead'
import { useResources } from '../lib/resources'
import { useTitle } from '../lib/useTitle'

export default function RecommendedReads() {
  useTitle('Recommended Reads')
  const { data, loading } = useResources()
  const books = data.filter((r) => r.kind === 'Books')

  return (
    <>
      <PageHead
        eyebrow="03 / The bookshelf"
        title="Recommended reads."
        lead="Books on trading, risk and the psychology of markets that are worth your time, whether you are starting out or refining a process."
      />
      <section className="container section--list">
        <p className="affiliate-note">
          Some links on this page are affiliate links. As an Amazon Associate I earn from qualifying
          purchases, at no extra cost to you.
        </p>
        {loading && <p className="admin-muted">Loading…</p>}
        <div className="books">
          {books.map((b) => (
            <BookCard key={b.title} book={b} />
          ))}
        </div>
        {!loading && books.length === 0 && <p className="empty">The reading list is coming soon.</p>}
        <p className="fine-print">
          Looking for traders and websites to follow? See <Link to="/resources" className="link">Other resources</Link>.
        </p>
      </section>
    </>
  )
}
