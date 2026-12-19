import Filters from '../components/Filters'
import InsightCard from '../components/InsightCard'
import PageHead from '../components/PageHead'
import { insightCategories } from '../data/site'
import { useInsights } from '../lib/insights'
import { supabase } from '../lib/supabase'
import { useFilter } from '../lib/useFilter'
import { useTitle } from '../lib/useTitle'

export default function Insights() {
  useTitle('Trading Insights')
  const [active, setActive] = useFilter(insightCategories)
  const { data: insights, loading, error } = useInsights()
  const shown = active ? insights.filter((i) => i.category === active) : insights

  return (
    <>
      <PageHead
        eyebrow="02 / The trader's journal"
        title="Trading insights."
        lead="Thoughts on trading psychology, risk, market behaviour and the continuous pursuit of becoming a better trader."
      />
      <section className="container section--list">
        <Filters label="Filter by topic" options={insightCategories} active={active} onChange={setActive} />
        {loading ? (
          <p className="empty">Loading articles…</p>
        ) : error ? (
          <p className="empty">{error}</p>
        ) : shown.length ? (
          <div className="cards" key={active ?? 'all'}>
            {shown.map((i) => (
              <InsightCard key={i.slug} insight={i} />
            ))}
          </div>
        ) : (
          <p className="empty">{active ? 'Nothing in this topic yet.' : 'No articles yet.'}</p>
        )}
        {!supabase && (
          <p className="fine-print">
            Sample articles for layout demonstration. Final articles to be supplied or approved by
            Vikrant.
          </p>
        )}
      </section>
    </>
  )
}
