// Decorative candlestick illustration. The values are made up for the design
// and are not market data, so it is hidden from assistive tech.

type Candle = { x: number; high: number; low: number; open: number; size: number; up: boolean }

const candles: Candle[] = [
  { x: 20, high: 196, low: 250, open: 210, size: 30, up: true },
  { x: 48, high: 200, low: 246, open: 208, size: 26, up: false },
  { x: 76, high: 176, low: 236, open: 184, size: 40, up: true },
  { x: 104, high: 160, low: 206, open: 168, size: 26, up: true },
  { x: 132, high: 162, low: 214, open: 170, size: 32, up: false },
  { x: 160, high: 180, low: 226, open: 190, size: 24, up: false },
  { x: 188, high: 150, low: 214, open: 158, size: 46, up: true },
  { x: 216, high: 128, low: 176, open: 136, size: 30, up: true },
  { x: 244, high: 120, low: 160, open: 128, size: 22, up: false },
  { x: 272, high: 132, low: 180, open: 140, size: 30, up: false },
  { x: 300, high: 104, low: 172, open: 112, size: 50, up: true },
  { x: 328, high: 86, low: 130, open: 94, size: 26, up: true },
  { x: 356, high: 90, low: 138, open: 98, size: 28, up: false },
  { x: 384, high: 66, low: 128, open: 74, size: 44, up: true },
  { x: 412, high: 50, low: 96, open: 58, size: 26, up: true },
  { x: 440, high: 56, low: 104, open: 64, size: 28, up: false },
  { x: 468, high: 30, low: 96, open: 38, size: 48, up: true },
]

const gridLines = [50, 110, 170, 230]
const trend = '27,236 83,214 139,196 195,184 251,160 307,146 363,120 419,94 475,72'

export default function CandleChart() {
  return (
    <figure className="chart-card">
      <div className="chart-card__head mono">
        <span>Price action study</span>
        <span>Daily</span>
      </div>
      <svg viewBox="0 0 520 290" aria-hidden="true" className="chart-card__svg">
        <g className="chart__grid">
          {gridLines.map((y) => (
            <line key={y} x1="0" y1={y} x2="520" y2={y} />
          ))}
        </g>
        <polyline points={trend} className="chart__trend" />
        {candles.map((c) => (
          <g key={c.x} className={c.up ? 'candle candle--up' : 'candle candle--down'}>
            <line x1={c.x + 7} y1={c.high} x2={c.x + 7} y2={c.low} />
            <rect x={c.x} y={c.open} width="14" height={c.size} />
          </g>
        ))}
      </svg>
      <figcaption className="chart-card__note">
        Illustrative chart for design only. Not market data or a recommendation.
      </figcaption>
    </figure>
  )
}
