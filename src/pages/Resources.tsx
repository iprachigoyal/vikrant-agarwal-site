import Filters from '../components/Filters'
import PageHead from '../components/PageHead'
import ResourceCard from '../components/ResourceCard'
import { resourceKinds } from '../data/site'
import { useResources } from '../lib/resources'
import { useFilter } from '../lib/useFilter'
import { useTitle } from '../lib/useTitle'

export default function Resources() {
  useTitle('Other Resources')
  const [active, setActive] = useFilter(resourceKinds)
  const { data: resources, loading } = useResources()
  const shown = active ? resources.filter((r) => r.kind === active) : resources

  return (
    <>
      <PageHead
        eyebrow="03 / The learning library"
        title="Other resources."
        lead="A curated collection of books, traders and websites for learning more about the markets."
      />
      <section className="container section--list">
        <Filters label="Filter by type" options={resourceKinds} active={active} onChange={setActive} />
        <div className="cards" key={active ?? 'all'}>
          {loading && <p className="admin-muted">Loading…</p>}
          {shown.map((r) => (
            <ResourceCard key={r.title + r.kind} resource={r} />
          ))}
        </div>
        <p className="fine-print">
          Suggested resources, subject to Vikrant's approval. Podcasts, interviews and articles can be
          added later.
        </p>
      </section>
    </>
  )
}
