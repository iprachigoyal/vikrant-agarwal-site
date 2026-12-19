import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { resourceKinds, type ResourceKind } from '../../data/site'
import {
  amazonSearch,
  createResource,
  deleteResource,
  getResource,
  listResources,
  updateResource,
  type ResourceDraft,
} from '../../lib/resources'

const empty: ResourceDraft = {
  kind: 'Books',
  title: '',
  meta: '',
  summary: '',
  url: '',
  position: 0,
  published: true,
}

const metaLabel: Record<ResourceKind, { label: string; hint: string }> = {
  Books: { label: 'Author', hint: 'e.g. Jack D. Schwager' },
  Traders: { label: 'Short label', hint: 'e.g. Indian trader' },
  Websites: { label: 'Short label', hint: 'e.g. Charting platform' },
}

export default function AdminResourceEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isNew = !id

  const [draft, setDraft] = useState<ResourceDraft>(empty)
  const [loading, setLoading] = useState(!isNew)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) return
    getResource(id)
      .then((row) => {
        if (!row) {
          setError('This resource was not found. It may have been deleted.')
          return
        }
        const { kind, title, meta, summary, url, position, published } = row
        setDraft({ kind, title, meta, summary, url, position, published })
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const set = <K extends keyof ResourceDraft>(key: K, value: ResourceDraft[K]) =>
    setDraft((d) => ({ ...d, [key]: value }))

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const clean: ResourceDraft = {
      ...draft,
      title: draft.title.trim(),
      meta: draft.meta.trim(),
      summary: draft.summary.trim(),
      url: draft.url.trim(),
    }
    if (clean.url && !/^https?:\/\//i.test(clean.url)) {
      setError('The link must start with https://')
      return
    }
    setBusy(true)
    setError('')
    try {
      if (isNew) {
        // New resources go to the end of the list.
        const all = await listResources()
        clean.position = Math.max(0, ...all.map((r) => r.position)) + 10
        await createResource(clean)
      } else {
        await updateResource(id, clean)
      }
      navigate('/admin/resources', { replace: true })
    } catch (err) {
      setError((err as Error).message)
      setBusy(false)
    }
  }

  async function onDelete() {
    if (!id || !window.confirm(`Delete "${draft.title}" from Other Resources? This cannot be undone.`)) return
    setBusy(true)
    try {
      await deleteResource(id)
      navigate('/admin/resources', { replace: true })
    } catch (err) {
      setError((err as Error).message)
      setBusy(false)
    }
  }

  if (loading) return <p className="admin-muted">Loading…</p>

  const { label, hint } = metaLabel[draft.kind]

  return (
    <form className="editor" onSubmit={onSubmit}>
      <div className="section-head">
        <div>
          <Link to="/admin/resources" className="back-link">
            &larr; All resources
          </Link>
          <h1 className="title">{isNew ? 'New resource' : 'Edit resource'}</h1>
        </div>
        <div className="admin-bar__actions">
          <button type="submit" className="btn btn--primary btn--sm" disabled={busy}>
            {busy ? 'Saving…' : 'Save'}
          </button>
        </div>
      </div>

      <p role="alert" className="form__error">
        {error}
      </p>

      <div className="editor__grid">
        <div className="editor__main">
          <div className="field">
            <label htmlFor="rs-title">{draft.kind === 'Books' ? 'Book title' : 'Name'}</label>
            <input
              id="rs-title"
              value={draft.title}
              onChange={(e) => set('title', e.target.value)}
              maxLength={200}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="rs-meta">{label}</label>
            <input
              id="rs-meta"
              value={draft.meta}
              onChange={(e) => set('meta', e.target.value)}
              maxLength={120}
              placeholder={hint}
            />
          </div>

          <div className="field">
            <label htmlFor="rs-summary">Summary</label>
            <textarea
              id="rs-summary"
              rows={3}
              value={draft.summary}
              onChange={(e) => set('summary', e.target.value)}
              maxLength={300}
              placeholder="One or two lines about why it is worth reading or visiting."
            />
          </div>

          <div className="field">
            <label htmlFor="rs-url">{draft.kind === 'Books' ? 'Amazon link' : 'Website link'}</label>
            <input
              id="rs-url"
              type="url"
              inputMode="url"
              value={draft.url}
              onChange={(e) => set('url', e.target.value)}
              placeholder={draft.kind === 'Books' ? 'https://www.amazon.in/dp/…' : 'https://…'}
            />
            <small className="form__note">
              {draft.kind === 'Books'
                ? 'Open the book on amazon.in and copy the address from the browser. '
                : 'Leave empty to show "Link coming soon". '}
              {draft.kind === 'Books' && (
                <button
                  type="button"
                  className="link-button"
                  disabled={!draft.title.trim()}
                  onClick={() => set('url', amazonSearch(draft.title, draft.meta))}
                >
                  Or use an Amazon search for this book
                </button>
              )}
            </small>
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
              <strong>Show on the site</strong>
              <small>Turn off to hide it without deleting it.</small>
            </span>
          </label>

          <div className="field">
            <label htmlFor="rs-kind">Type</label>
            <select
              id="rs-kind"
              value={draft.kind}
              onChange={(e) => set('kind', e.target.value as ResourceKind)}
            >
              {resourceKinds.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </div>

          {!isNew && (
            <button type="button" className="btn btn--danger btn--sm" onClick={onDelete} disabled={busy}>
              Delete resource
            </button>
          )}
        </aside>
      </div>
    </form>
  )
}
