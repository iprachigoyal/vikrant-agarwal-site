import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import Markdown from '../../components/Markdown'
import { insightCategories, type InsightCategory } from '../../data/site'
import {
  createInsight,
  deleteInsight,
  getById,
  slugify,
  updateInsight,
  type InsightDraft,
} from '../../lib/insights'

const empty: InsightDraft = {
  slug: '',
  title: '',
  category: insightCategories[0],
  summary: '',
  body: '',
  published: false,
}

export default function AdminEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const isNew = !id

  const [draft, setDraft] = useState<InsightDraft>(empty)
  const [saved, setSaved] = useState<InsightDraft>(empty)
  const [slugTouched, setSlugTouched] = useState(false)
  const [loading, setLoading] = useState(!isNew)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState<string>(
    (location.state as { notice?: string } | null)?.notice ?? '',
  )
  const [tab, setTab] = useState<'write' | 'preview'>('write')

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved)

  useEffect(() => {
    if (!id) return
    getById(id)
      .then((row) => {
        if (!row) {
          setError('This article was not found. It may have been deleted.')
          return
        }
        const loaded: InsightDraft = {
          slug: row.slug,
          title: row.title,
          category: row.category,
          summary: row.summary,
          body: row.body,
          published: row.published,
        }
        setDraft(loaded)
        setSaved(loaded)
        setSlugTouched(true)
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  // Warn before closing the tab with unsaved changes.
  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const set = <K extends keyof InsightDraft>(key: K, value: InsightDraft[K]) =>
    setDraft((d) => {
      const next = { ...d, [key]: value }
      if (key === 'title' && !slugTouched) next.slug = slugify(String(value))
      return next
    })

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const clean = { ...draft, slug: slugify(draft.slug), title: draft.title.trim() }
    if (!clean.slug) {
      setError('Add a web address (slug) using letters and numbers.')
      return
    }
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const message = clean.published ? 'Saved. The article is live on the site.' : 'Saved as a draft.'
      if (isNew) {
        const row = await createInsight(clean)
        setSaved(clean)
        navigate(`/admin/edit/${row.id}`, { replace: true, state: { notice: message } })
        return
      }
      await updateInsight(id, clean)
      setSaved(clean)
      setDraft(clean)
      setNotice(message)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  async function onDelete() {
    if (!id || !window.confirm(`Delete "${draft.title}"? This cannot be undone.`)) return
    setBusy(true)
    try {
      await deleteInsight(id)
      setSaved(draft) // nothing left to warn about
      navigate('/admin', { replace: true })
    } catch (err) {
      setError((err as Error).message)
      setBusy(false)
    }
  }

  if (loading) return <p className="admin-muted">Loading…</p>

  return (
    <form className="editor" onSubmit={onSubmit}>
      <div className="section-head">
        <div>
          <Link to="/admin" className="back-link">
            &larr; All articles
          </Link>
          <h1 className="title">{isNew ? 'New article' : 'Edit article'}</h1>
        </div>
        <div className="admin-bar__actions">
          {!isNew && saved.published && (
            <Link to={`/insights/${saved.slug}`} className="text-link">
              View on site
            </Link>
          )}
          <button type="submit" className="btn btn--primary btn--sm" disabled={busy}>
            {busy ? 'Saving…' : draft.published ? 'Save and publish' : 'Save draft'}
          </button>
        </div>
      </div>

      <p role="alert" className="form__error">
        {error}
      </p>
      <p role="status" className="form__status">
        {notice}
      </p>

      <div className="editor__grid">
        <div className="editor__main">
          <div className="field">
            <label htmlFor="ed-title">Title</label>
            <input
              id="ed-title"
              value={draft.title}
              onChange={(e) => set('title', e.target.value)}
              maxLength={200}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="ed-summary">Summary</label>
            <textarea
              id="ed-summary"
              rows={2}
              value={draft.summary}
              onChange={(e) => set('summary', e.target.value)}
              maxLength={300}
              placeholder="One or two lines, shown on the article cards."
            />
          </div>

          <div className="field">
            <div className="editor__body-head">
              <label htmlFor="ed-body">Article</label>
              <div className="editor__tabs" role="group" aria-label="Editor view">
                <button
                  type="button"
                  className="chip"
                  aria-pressed={tab === 'write'}
                  onClick={() => setTab('write')}
                >
                  Write
                </button>
                <button
                  type="button"
                  className="chip"
                  aria-pressed={tab === 'preview'}
                  onClick={() => setTab('preview')}
                >
                  Preview
                </button>
              </div>
            </div>
            {tab === 'write' ? (
              <>
                <textarea
                  id="ed-body"
                  className="editor__body"
                  data-lenis-prevent
                  rows={20}
                  value={draft.body}
                  onChange={(e) => set('body', e.target.value)}
                  placeholder="Write the article here. Leave a blank line between paragraphs."
                />
                <p className="form__note">
                  Formatting: <code>## Heading</code>, <code>**bold**</code>, <code>*italic*</code>,{' '}
                  <code>- list item</code>, <code>&gt; quote</code>,{' '}
                  <code>[link text](https://example.com)</code>.
                </p>
              </>
            ) : (
              <div className="editor__preview">
                {draft.body.trim() ? (
                  <Markdown source={draft.body} />
                ) : (
                  <p className="admin-muted">Nothing to preview yet.</p>
                )}
              </div>
            )}
          </div>
        </div>

        <aside className="editor__side">
          <label className="toggle">
            <input
              type="checkbox"
              checked={draft.published}
              onChange={(e) => set('published', e.target.checked)}
            />
            <span>
              <strong>Published</strong>
              <small>Visible on the site. Leave off to keep it as a draft.</small>
            </span>
          </label>

          <div className="field">
            <label htmlFor="ed-category">Category</label>
            <select
              id="ed-category"
              value={draft.category}
              onChange={(e) => set('category', e.target.value as InsightCategory)}
            >
              {insightCategories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="ed-slug">Web address</label>
            <input
              id="ed-slug"
              value={draft.slug}
              onChange={(e) => {
                setSlugTouched(true)
                set('slug', e.target.value)
              }}
              onBlur={(e) => set('slug', slugify(e.target.value))}
              pattern="[a-z0-9]+(-[a-z0-9]+)*"
              title="Lowercase letters, numbers and dashes"
              required
            />
            <small className="form__note">/insights/{draft.slug || '…'}</small>
          </div>

          {!isNew && (
            <button type="button" className="btn btn--danger btn--sm" onClick={onDelete} disabled={busy}>
              Delete article
            </button>
          )}
        </aside>
      </div>
    </form>
  )
}
