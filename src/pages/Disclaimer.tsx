import PageHead from '../components/PageHead'
import { site } from '../data/site'
import { useTitle } from '../lib/useTitle'

export default function Disclaimer() {
  useTitle('Disclaimer')
  const { legal } = site

  return (
    <>
      <PageHead
        eyebrow="Disclaimer"
        title="Please read before you read on."
        lead="This website is a personal learning journal. It is for education only and is not investment advice."
      />
      <section className="container section--tight">
        <div className="prose legal" data-reveal>
          {legal.sections.map((s) => (
            <div key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.body.replace('{sebi}', legal.sebiStatus)}</p>
            </div>
          ))}
          <p className="legal__updated">By using this website, you agree to this disclaimer.</p>
        </div>
      </section>
    </>
  )
}
