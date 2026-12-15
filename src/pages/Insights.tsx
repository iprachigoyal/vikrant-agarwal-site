import Filters from '../components/Filters'
import InsightCard from '../components/InsightCard'
import PageHead from '../components/PageHead'
import { insightCategories, site } from '../data/site'
import { useFilter } from '../lib/useFilter'
import { useTitle } from '../lib/useTitle'

export default function Insights() {
  useTitle('Trading Insights')
  const [active, setActive] = useFilter(insightCategories)
  const shown = active ? site.insights.filter((i) => i.category === active) : site.insights

  return (
    <>
      <PageHead
        eyebrow="02 / The trader's journal"
        title="Trading insights."
        lead="Thoughts on trading psychology, risk, market behaviour and the continuous pursuit of becoming a better trader."
      />
      <section className="container section--list">
        <Filters label="Filter by topic" options={insightCategories} active={active} onChange={setActive} />
        {shown.length ? (
          <div className="cards" key={active ?? 'all'}>
            {shown.map((i) => (
              <InsightCard key={i.slug} insight={i} />
            ))}
          </div>
        ) : (
          <p className="empty">Nothing in this topic yet.</p>
        )}
        <p className="fine-print">
          Sample articles for layout demonstration. Final articles to be supplied or approved by Vikrant.
        </p>
      </section>
    </>
  )
}
