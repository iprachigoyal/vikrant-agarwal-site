import { Link } from 'react-router-dom'
import Filters from '../components/Filters'
import PageHead from '../components/PageHead'
import ResourceCard from '../components/ResourceCard'
import { resourceKinds } from '../data/site'

// Books have their own page (Recommended Reads); this one lists the rest.
const kinds = resourceKinds.filter((k) => k !== 'Books')
import { useResources } from '../lib/resources'
import { useFilter } from '../lib/useFilter'
import { useTitle } from '../lib/useTitle'

export default function Resources() {
  useTitle('Other Resources')
  const [active, setActive] = useFilter(kinds)
  const { data, loading } = useResources()
  const resources = data.filter((r) => r.kind !== 'Books')
  const shown = active ? resources.filter((r) => r.kind === active) : resources

  return (
    <>
      <PageHead
        eyebrow="04 / The learning library"
        title="Other resources."
        lead="Traders and websites worth following for learning more about the markets."
      />
      <section className="container section--list">
        <Filters label="Filter by type" options={kinds} active={active} onChange={setActive} />
        <div className="cards" key={active ?? 'all'}>
          {loading && <p className="admin-muted">Loading…</p>}
          {shown.map((r) => (
            <ResourceCard key={r.title + r.kind} resource={r} />
          ))}
        </div>
        <p className="fine-print">
          Looking for books? See <Link to="/recommended-reads" className="link">Recommended reads</Link>.
        </p>
      </section>
    </>
  )
}
