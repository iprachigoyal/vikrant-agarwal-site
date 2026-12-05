import type { CSSProperties } from 'react'

// An illustration of a planned trade: entry, stop-loss and target at 1:2.
// The candles are made up for the picture and are not market data.
// When the figure scrolls into view the candles appear one by one, then the
// trade plan is drawn (see "Trade diagram" in index.css).

const W = 760
// Only the band of the chart that holds the candles is drawn.
const TOP = 56
const H = 180
const ENTRY = 170
const STOP = 215
const TARGET = 80
const FROM_X = 310 // the candle where the trade is entered
const TO_X = 650

// [wickTop, wickBottom, open, close] in chart pixels (smaller y is a higher price).
const candles: [number, number, number, number][] = [
  [148, 196, 158, 188],
  [176, 208, 184, 202],
  [186, 212, 204, 192],
  [180, 206, 194, 186],
  [182, 210, 186, 202],
  [188, 211, 202, 194],
  [178, 200, 194, 182],
  [160, 186, 182, 166],
  [150, 176, 166, 156],
  [148, 172, 156, 166],
  [140, 170, 166, 146],
  [120, 150, 146, 126],
  [118, 140, 126, 134],
  [100, 136, 134, 106],
  [84, 110, 106, 90],
  [76, 96, 90, 82],
]

const pct = (y: number) => `${((y - TOP) / H) * 100}%`

export default function TradeDiagram() {
  return (
    <figure className="trade-figure" data-reveal>
      <div className="trade">
        <svg
          viewBox={`0 ${TOP} ${W} ${H}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          className="trade__svg"
        >
          <rect x={FROM_X} y={TARGET} width={TO_X - FROM_X} height={ENTRY - TARGET} className="trade__zone-fill trade__zone-fill--reward" />
          <rect x={FROM_X} y={ENTRY} width={TO_X - FROM_X} height={STOP - ENTRY} className="trade__zone-fill trade__zone-fill--risk" />
          <line x1={FROM_X} y1={TARGET} x2={TO_X} y2={TARGET} className="trade__line trade__line--dashed" />
          <line x1={FROM_X} y1={ENTRY} x2={TO_X} y2={ENTRY} className="trade__line" />
          <line x1={FROM_X} y1={STOP} x2={TO_X} y2={STOP} className="trade__line trade__line--dashed" />
          {candles.map(([top, bottom, open, close], i) => {
            const x = 30 + i * 40
            const up = close < open
            return (
              <g
                key={x}
                className={up ? 'candle candle--up' : 'candle candle--down'}
                style={{ '--i': i } as CSSProperties}
              >
                <line x1={x} y1={top} x2={x} y2={bottom} />
                <rect x={x - 8} y={Math.min(open, close)} width="16" height={Math.abs(open - close)} />
              </g>
            )
          })}
        </svg>

        <span
          className="trade__dot"
          aria-hidden="true"
          style={{ top: pct(ENTRY), left: `${(FROM_X / W) * 100}%` }}
        />
        <span className="trade__label" style={{ top: pct(TARGET) }}>
          Target
        </span>
        <span className="trade__label" style={{ top: pct(ENTRY) }}>
          Entry
        </span>
        <span className="trade__label" style={{ top: pct(STOP) }}>
          Stop-loss
        </span>
        <span className="trade__zone" style={{ top: pct((TARGET + ENTRY) / 2) }}>
          Reward 2R
        </span>
        <span className="trade__zone" style={{ top: pct((ENTRY + STOP) / 2) }}>
          Risk 1R
        </span>
      </div>

      <figcaption className="trade-figure__note">
        Illustration of a planned trade: 1 of risk for 2 of reward. Not market data and not a
        recommendation.
      </figcaption>
    </figure>
  )
}
