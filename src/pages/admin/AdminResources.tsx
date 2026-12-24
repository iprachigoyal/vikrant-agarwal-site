import { ArrowDown, ArrowUp } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteResource, listResources, updateResource, type ResourceRow } from '../../lib/resources'

export default function AdminResources() {
  const [rows, setRows] = useState<ResourceRow[] | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(() => {
    listResources()
      .then((r) => {
        setRows(r)
        setError('')
      })
      .catch((err: Error) => setError(err.message))
  }, [])

  useEffect(load, [load])

  async function run(task: () => Promise<unknown>) {
    setBusy(true)
    try {
      await task()
      load()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const remove = (row: ResourceRow) => {
    if (!window.confirm(`Delete "${row.title}" from Other Resources? This cannot be undone.`)) return
    void run(() => deleteResource(row.id))
  }

  // Swap with the neighbour above or below. Positions are renumbered in steps
  // of 10 so the order stays tidy whatever it was before.
  const move = (index: number, by: -1 | 1) => {
    if (!rows) return
    const next = [...rows]
    const [row] = next.splice(index, 1)
    next.splice(index + by, 0, row)
    void run(() =>
      Promise.all(
        next
          .map((r, i) => ({ r, position: (i + 1) * 10 }))
          .filter(({ r, position }) => r.position !== position)
          .map(({ r, position }) => updateResource(r.id, { position })),
      ),
    )
  }

  return (
    <section>
      <div className="section-head">
        <h1 className="title">Books &amp; resources</h1>
        <Link to="/admin/resources/new" className="btn btn--primary btn--sm">
          New resource
        </Link>
      </div>

      <p role="alert" className="form__error">
        {error}
      </p>

      {rows === null && !error && <p className="admin-muted">Loading…</p>}
      {rows?.length === 0 && <p className="admin-muted">No resources yet. Start with "New resource".</p>}

      {rows && rows.length > 0 && (
        <table className="admin-table">
          <thead>
            <tr>
              <th scope="col">Order</th>
              <th scope="col">Title</th>
              <th scope="col">Type</th>
              <th scope="col">Link</th>
              <th scope="col">Status</th>
              <th scope="col">
                <span className="visually-hidden">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.id}>
                <td className="admin-table__order">
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={`Move "${row.title}" up`}
                    title="Move up"
                    disabled={busy || i === 0}
                    onClick={() => move(i, -1)}
                  >
                    <ArrowUp size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={`Move "${row.title}" down`}
                    title="Move down"
                    disabled={busy || i === rows.length - 1}
                    onClick={() => move(i, 1)}
                  >
                    <ArrowDown size={16} aria-hidden="true" />
                  </button>
                </td>
                <td>
                  <div className="admin-table__book">
                    {row.kind === 'Books' && (
                      <span className="admin-table__thumb" aria-hidden="true">
                        {row.cover && <img src={row.cover} alt="" loading="lazy" />}
                      </span>
                    )}
                    <div>
                      <Link to={`/admin/resources/edit/${row.id}`} className="admin-table__title">
                        {row.title}
                      </Link>
                      {row.meta && <small className="admin-table__sub">{row.meta}</small>}
                    </div>
                  </div>
                </td>
                <td>{row.kind}</td>
                <td>
                  {row.url ? (
                    <a href={row.url} target="_blank" rel="noopener noreferrer" className="text-link">
                      {hostOf(row.url)}
                    </a>
                  ) : (
                    <span className="admin-muted">No link</span>
                  )}
                </td>
                <td>
                  <span className={row.published ? 'badge badge--live' : 'badge'}>
                    {row.published ? 'Shown' : 'Hidden'}
                  </span>
                </td>
                <td className="admin-table__actions">
                  <Link to={`/admin/resources/edit/${row.id}`} className="text-link">
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="link-button link-button--danger"
                    disabled={busy}
                    onClick={() => remove(row)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}
