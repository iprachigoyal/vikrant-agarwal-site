// Decorative trend illustration for the hero. The points are made up for the
// design and are not market data, so the chart is hidden from assistive tech.

const W = 960
const H = 300

const points: [number, number][] = [
  [0, 246],
  [80, 232],
  [160, 240],
  [240, 202],
  [320, 214],
  [400, 168],
  [480, 182],
  [560, 138],
  [640, 150],
  [720, 104],
  [800, 118],
  [880, 72],
  [960, 50],
]

// Catmull-Rom to cubic Bezier, so the line passes through every point smoothly.
function smoothPath(pts: [number, number][]) {
  let d = `M ${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`
  }
  return d
}

const line = smoothPath(points)
const area = `${line} L ${W} ${H} L 0 ${H} Z`
const last = points[points.length - 1]
const gridLines = [60, 120, 180, 240]

export default function TrendChart({ floating = false }: { floating?: boolean }) {
  return (
    <figure className={floating ? 'chart-card chart-card--float' : 'chart-card'}>
      <div className="chart-card__head">
        <span className="chart-card__label">Price action study</span>
        <span className="chart-card__tag">Illustration</span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        aria-hidden="true"
        className="chart-card__svg"
      >
        <defs>
          <linearGradient id="trend-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {gridLines.map((y) => (
          <line key={y} x1="0" y1={y} x2={W} y2={y} className="chart__grid" />
        ))}
        <path d={area} fill="url(#trend-fill)" className="chart__area" />
        <path d={line} pathLength={1} className="chart__line" />
        <circle cx={last[0]} cy={last[1]} r="14" className="chart__halo" />
        <circle cx={last[0]} cy={last[1]} r="6" className="chart__dot" />
      </svg>
      {!floating && (
        <figcaption className="chart-card__note">
          Illustrative chart for design only. Not market data or a recommendation.
        </figcaption>
      )}
    </figure>
  )
}
