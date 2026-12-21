import { ImageUp, LoaderCircle, X } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { resourceKinds, type ResourceKind } from '../../data/site'
import { uploadImage } from '../../lib/media'
import {
  amazonSearch,
  isAmazon,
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
  cover: '',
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
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!id) return
    getResource(id)
      .then((row) => {
        if (!row) {
          setError('This resource was not found. It may have been deleted.')
          return
        }
        const { kind, title, meta, summary, url, cover, position, published } = row
        setDraft({ kind, title, meta, summary, url, cover, position, published })
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const set = <K extends keyof ResourceDraft>(key: K, value: ResourceDraft[K]) =>
    setDraft((d) => ({ ...d, [key]: value }))

  async function onCoverFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setUploading(true)
    setError('')
    try {
      set('cover', await uploadImage(file, 'covers'))
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setUploading(false)
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const clean: ResourceDraft = {
      ...draft,
      title: draft.title.trim(),
      meta: draft.meta.trim(),
      summary: draft.summary.trim(),
      url: draft.url.trim(),
      // Covers belong to books only.
      cover: draft.kind === 'Books' ? draft.cover.trim() : '',
    }
    if (clean.url && !/^https?:\/\//i.test(clean.url)) {
      setError('The link must start with https://')
      return
    }
    if (clean.cover && !/^https:\/\//i.test(clean.cover)) {
      setError('The cover picture address must start with https://')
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
    if (!id || !window.confirm(`Delete "${draft.title}" from the site? This cannot be undone.`)) return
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
            &larr; Books &amp; resources
          </Link>
          <h1 className="title">{isNew ? (draft.kind === 'Books' ? 'New book' : 'New resource') : draft.kind === 'Books' ? 'Edit book' : 'Edit resource'}</h1>
        </div>
        <div className="admin-bar__actions">
          <button type="submit" className="btn btn--primary btn--sm" disabled={busy || uploading}>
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
            <label htmlFor="rs-url">{draft.kind === 'Books' ? 'Amazon affiliate link' : 'Website link'}</label>
            <input
              id="rs-url"
              type="url"
              inputMode="url"
              value={draft.url}
              onChange={(e) => set('url', e.target.value)}
              placeholder={draft.kind === 'Books' ? 'https://amzn.to/… or https://www.amazon.in/dp/…?tag=…' : 'https://…'}
            />
            <small className="form__note">
              {draft.kind === 'Books'
                ? 'In Amazon Associates, open the book and use the SiteStripe "Get link" bar at the top of the page, then paste the link here (a short amzn.to link or the full link with your tag). '
                : 'Leave empty to show "Link coming soon". '}
              {draft.kind === 'Books' && draft.url && !isAmazon(draft.url) && (
                <strong>This does not look like an Amazon link. </strong>
              )}
              {draft.kind === 'Books' && draft.url && isAmazon(draft.url) && !/amzn\.|[?&]tag=/.test(draft.url) && (
                <strong>This link has no affiliate tag, so purchases will not be credited. </strong>
              )}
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
          {draft.kind === 'Books' && (
            <div className="field cover-field">
              <span className="cover-field__label">Cover picture</span>
              <div className="cover-field__preview">
                {draft.cover ? (
                  <img src={draft.cover} alt="Cover preview" />
                ) : (
                  <span>
                    No cover yet.
                    <br />
                    The site shows a plain lettered cover.
                  </span>
                )}
              </div>
              <div className="cover-field__actions">
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => fileRef.current?.click()}
                  disabled={uploading}
                >
                  {uploading ? <LoaderCircle size={16} className="spin" aria-hidden="true" /> : <ImageUp size={16} aria-hidden="true" />}
                  {uploading ? 'Uploading…' : draft.cover ? 'Replace' : 'Upload cover'}
                </button>
                {draft.cover && (
                  <button type="button" className="link-button" onClick={() => set('cover', '')}>
                    <X size={14} aria-hidden="true" /> Remove
                  </button>
                )}
              </div>
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                hidden
                onChange={onCoverFile}
              />
              <label htmlFor="rs-cover" className="cover-field__sub">
                Or paste a picture address
              </label>
              <input
                id="rs-cover"
                type="url"
                inputMode="url"
                value={draft.cover}
                onChange={(e) => set('cover', e.target.value)}
                placeholder="https://…"
              />
              <small className="form__note">JPG, PNG or WebP, up to 5 MB. A tall picture (2:3) looks best.</small>
            </div>
          )}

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
