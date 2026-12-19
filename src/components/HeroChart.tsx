// Decorative trend sketch for the home page. Not market data.
const points = [
  [6, 186], [36, 168], [56, 176], [84, 140], [108, 152], [134, 112], [160, 124],
  [186, 84], [210, 98], [234, 92], [258, 106], [282, 90], [304, 50], [324, 64], [348, 30], [370, 42], [390, 16],
]

export default function HeroChart() {
  const line = points.map(([x, y]) => `${x},${y}`).join(' ')
  return (
    <svg className="hero-chart" viewBox="0 0 400 220" role="img" aria-label="Sketch of a rising trend with pullbacks">
      <g className="hero-chart__grid">
        {[40, 80, 120, 160, 200].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} />
        ))}
        {[40, 120, 200, 280, 360].map((x) => (
          <line key={x} x1={x} x2={x} y1="0" y2="220" />
        ))}
      </g>
      <line className="hero-chart__trend" x1="6" y1="192" x2="392" y2="40" />
      <rect className="hero-chart__base" x="180" y="78" width="104" height="30" rx="2" />
      <polyline className="hero-chart__line" points={line} pathLength={1} />
      {[[186, 84], [304, 50], [390, 16]].map(([x, y]) => (
        <circle key={x} className="hero-chart__dot" cx={x} cy={y} r="4" />
      ))}
      <text x="14" y="212">Observation</text>
      <text x="194" y="130">Patience</text>
      <text x="296" y="92">Execution</text>
    </svg>
  )
}
