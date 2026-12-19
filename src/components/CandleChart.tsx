// Decorative candlestick sketch beside the Home intro. Not market data.
// A trend, a tight base, then a breakout: the swing setup in miniature.

// Closing prices, one per candle. Each candle opens at the previous close.
const closes = [
  100, 104, 102, 107, 111, 109, 114, 118, 116, 121, 119, 122, 120, 121.5, 119.5, 121, 120.5,
  127, 132, 130, 136, 141, 139, 145,
]
// Wick lengths above and below the body, fixed so the sketch never changes.
const wicks = [
  [1.5, 1], [1, 2], [2, 1], [1, 1.5], [2, 1], [1, 2], [1.5, 1], [2, 1.5], [1, 1], [1.5, 2],
  [1, 1.5], [1.5, 1], [1, 1], [1, 1.5], [1, 1], [1, 1.5], [1, 1], [2, 0.5], [1.5, 1], [1, 2],
  [2, 1], [1.5, 1], [1, 2], [2, 1],
]

const W = 440
const H = 300
const PAD = { top: 20, right: 20, bottom: 20, left: 20 }
const LO = 95
const HI = 150
const step = (W - PAD.left - PAD.right) / closes.length
const body = step * 0.56
const y = (p: number) => PAD.top + ((HI - p) / (HI - LO)) * (H - PAD.top - PAD.bottom)

const candles = closes.map((close, i) => {
  const open = i === 0 ? 97 : closes[i - 1]
  const [up, down] = wicks[i]
  return {
    x: PAD.left + step * i + step / 2,
    open,
    close,
    high: Math.max(open, close) + up,
    low: Math.min(open, close) - down,
    rising: close >= open,
  }
})

// A smooth trailing average of the closes, drawn as a dashed guide.
const average = closes.map((_, i) => {
  const slice = closes.slice(Math.max(0, i - 4), i + 1)
  return slice.reduce((a, b) => a + b, 0) / slice.length
})
const averageLine = average.map((p, i) => `${candles[i].x.toFixed(1)},${y(p).toFixed(1)}`).join(' ')

// The base the price coils in before the breakout (candles 11 to 16).
const baseTop = y(122.6)
const baseBottom = y(118.6)
const baseLeft = candles[11].x - step / 2
const baseRight = candles[16].x + step / 2

export default function CandleChart() {
  return (
    <svg
      className="candle-chart"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Sketch of a candlestick chart: an uptrend, a tight base, then a breakout"
    >
      <g className="candle-chart__grid">
        {[0, 1, 2, 3, 4].map((i) => {
          const gy = PAD.top + (i * (H - PAD.top - PAD.bottom)) / 4
          return <line key={i} x1={PAD.left} x2={W - PAD.right} y1={gy} y2={gy} />
        })}
      </g>

      <rect
        className="candle-chart__base"
        x={baseLeft}
        y={baseTop}
        width={baseRight - baseLeft}
        height={baseBottom - baseTop}
        rx="2"
      />
      <text className="candle-chart__label" x={baseLeft} y={baseBottom + 18}>
        Base
      </text>

      <polyline className="candle-chart__avg" points={averageLine} pathLength={1} />

      <g>
        {candles.map((c, i) => {
          const top = y(Math.max(c.open, c.close))
          const height = Math.max(1.5, y(Math.min(c.open, c.close)) - top)
          return (
            <g
              key={i}
              className={c.rising ? 'candle candle--up' : 'candle candle--down'}
              style={{ animationDelay: `${0.25 + i * 0.045}s` }}
            >
              <line x1={c.x} x2={c.x} y1={y(c.high)} y2={y(c.low)} />
              <rect x={c.x - body / 2} y={top} width={body} height={height} rx="1" />
            </g>
          )
        })}
      </g>

      <text className="candle-chart__label" x={candles[13].x - 4} y={y(127.5)}>
        Breakout
      </text>
    </svg>
  )
}
