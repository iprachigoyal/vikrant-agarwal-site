import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteInsight, listAll, type InsightRow } from '../../lib/insights'

const date = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export default function AdminList() {
  const [rows, setRows] = useState<InsightRow[] | null>(null)
  const [error, setError] = useState('')

  const load = useCallback(() => {
    listAll()
      .then((r) => {
        setRows(r)
        setError('')
      })
      .catch((err: Error) => setError(err.message))
  }, [])

  useEffect(load, [load])

  async function remove(row: InsightRow) {
    if (!window.confirm(`Delete "${row.title}"? This cannot be undone.`)) return
    try {
      await deleteInsight(row.id)
      load()
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <section>
      <div className="section-head">
        <h1 className="title">Trading insights</h1>
        <Link to="/admin/new" className="btn btn--primary btn--sm">
          New article
        </Link>
      </div>

      <p role="alert" className="form__error">
        {error}
      </p>

      {rows === null && !error && <p className="admin-muted">Loading…</p>}
      {rows?.length === 0 && <p className="admin-muted">No articles yet. Start with "New article".</p>}

      {rows && rows.length > 0 && (
        <table className="admin-table">
          <thead>
            <tr>
              <th scope="col">Title</th>
              <th scope="col">Category</th>
              <th scope="col">Status</th>
              <th scope="col">Last edited</th>
              <th scope="col">
                <span className="visually-hidden">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <Link to={`/admin/edit/${row.id}`} className="admin-table__title">
                    {row.title}
                  </Link>
                </td>
                <td>{row.category}</td>
                <td>
                  <span className={row.published ? 'badge badge--live' : 'badge'}>
                    {row.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td>{date(row.updatedAt)}</td>
                <td className="admin-table__actions">
                  {row.published && (
                    <Link to={`/insights/${row.slug}`} className="text-link">
                      View
                    </Link>
                  )}
                  <Link to={`/admin/edit/${row.id}`} className="text-link">
                    Edit
                  </Link>
                  <button type="button" className="link-button link-button--danger" onClick={() => remove(row)}>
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
