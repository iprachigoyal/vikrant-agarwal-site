import Arrow from './Arrow'
import type { Resource } from '../data/site'
import { isAmazon } from '../lib/resources'

// A book on Recommended Reads: cover, title, author, why read it, and a
// "Buy on Amazon" button. Links are affiliate links, so they carry
// rel="sponsored" as search engines ask.
export default function BookCard({ book }: { book: Resource }) {
  const rel = 'sponsored noopener noreferrer'
  const cover = book.cover ? (
    <img className="book__img" src={book.cover} alt="" loading="lazy" decoding="async" />
  ) : (
    <span className="book__plain">
      <span className="book__plain-title">{book.title}</span>
      <span className="book__plain-author">{book.meta}</span>
    </span>
  )

  return (
    <article className="book" data-reveal>
      {book.url ? (
        <a className="book__cover" href={book.url} target="_blank" rel={rel} tabIndex={-1} aria-hidden="true">
          {cover}
        </a>
      ) : (
        <div className="book__cover" aria-hidden="true">
          {cover}
        </div>
      )}
      <div className="book__body">
        <h2 className="book__title">{book.title}</h2>
        {book.meta && <p className="book__author">{book.meta}</p>}
        {book.summary && <p className="book__text">{book.summary}</p>}
        {book.url ? (
          <a className="btn btn--ghost btn--sm book__buy" href={book.url} target="_blank" rel={rel}>
            {isAmazon(book.url) ? 'Buy on Amazon' : 'Get the book'} <Arrow />
            <span className="visually-hidden">: {book.title} (opens in a new tab)</span>
          </a>
        ) : (
          <span className="card__note">Link coming soon</span>
        )}
      </div>
    </article>
  )
}
