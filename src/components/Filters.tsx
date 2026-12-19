type Props<T extends string> = {
  label: string
  options: readonly T[]
  active: T | null
  onChange: (value: T | null) => void
}

export default function Filters<T extends string>({ label, options, active, onChange }: Props<T>) {
  return (
    <div className="filters" role="group" aria-label={label}>
      <button type="button" className="chip" aria-pressed={active === null} onClick={() => onChange(null)}>
        All
      </button>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          className="chip"
          aria-pressed={active === o}
          onClick={() => onChange(o)}
        >
          {o}
        </button>
      ))}
    </div>
  )
}
