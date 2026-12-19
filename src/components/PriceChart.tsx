// Decorative price sketch beside the Home intro. Not market data.
// A swing trade in miniature: price bases, the entry triggers above the base,
// the stop sits under it, and the move runs toward the target.

const W = 480
const H = 320
const PAD = { top: 24, right: 64, bottom: 24, left: 4 }
const LO = 96
const HI = 150

// One price per step, left to right.
const prices = [
  100, 103, 101.5, 106, 109, 107, 112, 115.5, 113.5, 118, 120.5, 119, 121.5, 119.5, 121,
  120, 121.5, 120.5, 125, 129, 127.5, 133, 137, 135, 141, 145,
]

const x = (i: number) => PAD.left + (i * (W - PAD.left - PAD.right)) / (prices.length - 1)
const y = (p: number) => PAD.top + ((HI - p) / (HI - LO)) * (H - PAD.top - PAD.bottom)

// A smooth path through the points (Catmull-Rom turned into cubic curves).
const pts = prices.map((p, i) => [x(i), y(p)] as const)
const f = (n: number) => n.toFixed(1)
const line = pts
  .map(([px, py], i) => {
    if (i === 0) return `M${f(px)},${f(py)}`
    const [x0, y0] = pts[Math.max(0, i - 2)]
    const [x1, y1] = pts[i - 1]
    const [x3, y3] = pts[Math.min(pts.length - 1, i + 1)]
    const c1 = `${f(x1 + (px - x0) / 6)},${f(y1 + (py - y0) / 6)}`
    const c2 = `${f(px - (x3 - x1) / 6)},${f(py - (y3 - y1) / 6)}`
    return `C${c1} ${c2} ${f(px)},${f(py)}`
  })
  .join(' ')
const last = pts[pts.length - 1]
const area = `${line} L${f(last[0])},${H - PAD.bottom} L${f(pts[0][0])},${H - PAD.bottom} Z`

const levels = [
  { label: 'Target', price: 145, tone: 'target' },
  { label: 'Entry', price: 122.5, tone: 'entry' },
  { label: 'Stop', price: 117.5, tone: 'stop' },
]

const ENTRY = 18 // the step where price clears the base

export default function PriceChart() {
  return (
    <svg
      className="price-chart"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Sketch of a swing trade: price bases, breaks out above the entry level and runs toward the target"
    >
      <defs>
        <linearGradient id="price-chart-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#9a5639" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#9a5639" stopOpacity="0" />
        </linearGradient>
      </defs>

      {levels.map((l) => (
        <g key={l.label} className={`price-chart__level price-chart__level--${l.tone}`}>
          <line x1={PAD.left} x2={W - PAD.right + 6} y1={y(l.price)} y2={y(l.price)} />
          <text x={W - PAD.right + 14} y={y(l.price) + 4}>
            {l.label}
          </text>
        </g>
      ))}

      <path className="price-chart__area" d={area} fill="url(#price-chart-fill)" />
      <path className="price-chart__line" d={line} pathLength={1} />

      <circle className="price-chart__dot" cx={x(ENTRY)} cy={y(prices[ENTRY])} r="4.5" />
      <circle className="price-chart__dot" cx={last[0]} cy={last[1]} r="4.5" />
    </svg>
  )
}
