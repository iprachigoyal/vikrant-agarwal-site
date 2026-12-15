type Props = { eyebrow: string; title: string; lead: string }

export default function PageHead({ eyebrow, title, lead }: Props) {
  return (
    <header className="container page-head">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="display">{title}</h1>
      <p className="lead">{lead}</p>
    </header>
  )
}
