import { useState } from 'react'

// Both charts are plain arithmetic, not market data.

// Gain needed to get back to even after a loss: loss / (1 - loss).
const recovery = [10, 20, 30, 40, 50].map((loss) => ({
  loss,
  gain: Math.round((loss / (100 - loss)) * 1000) / 10,
}))

// Losing trades in a row before the account is halved, risking a fixed
// share of what is left on every trade: ln(0.5) / ln(1 - risk).
const streaks = [1, 2, 5, 10].map((risk) => ({
  risk,
  trades: Math.ceil(Math.log(0.5) / Math.log(1 - risk / 100)),
}))

const maxGain = Math.max(...recovery.map((d) => d.gain))
const maxTrades = Math.max(...streaks.map((d) => d.trades))

export function RecoveryChart() {
  const [active, setActive] = useState(recovery.length - 1)
  const current = recovery[active]

  return (
    <figure className="chart">
      <figcaption className="chart__head">
        <h3 className="chart__title">Losses are harder to undo than they look</h3>
        <p className="chart__sub">Gain needed to get back to even after a loss</p>
      </figcaption>
      <ul className="vbars">
        {recovery.map((d, i) => (
          <li
            key={d.loss}
            className={i === active ? 'vbar is-active' : 'vbar'}
            tabIndex={0}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <span className="sr-only">
              After a {d.loss}% loss, the gain needed is {d.gain}%.
            </span>
            <span className="vbar__track" aria-hidden="true">
              <span className="vbar__value">+{d.gain}%</span>
              <span className="vbar__fill" style={{ height: `${(d.gain / maxGain) * 100}%` }} />
            </span>
            <span className="vbar__label" aria-hidden="true">
              −{d.loss}%
            </span>
          </li>
        ))}
      </ul>
      <p className="chart__note" aria-live="polite">
        Lose {current.loss}% and you need a {current.gain}% gain just to get back to even.
      </p>
    </figure>
  )
}

export function StreakChart() {
  const [active, setActive] = useState(0)
  const current = streaks[active]

  return (
    <figure className="chart">
      <figcaption className="chart__head">
        <h3 className="chart__title">Small risk survives bad streaks</h3>
        <p className="chart__sub">Losing trades in a row before half the account is gone</p>
      </figcaption>
      <ul className="hbars">
        {streaks.map((d, i) => (
          <li
            key={d.risk}
            className={i === active ? 'hbar is-active' : 'hbar'}
            tabIndex={0}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <span className="sr-only">
              Risking {d.risk}% per trade, it takes {d.trades} losing trades in a row.
            </span>
            <span className="hbar__label" aria-hidden="true">
              {d.risk}% risk
            </span>
            <span className="hbar__track" aria-hidden="true">
              <span className="hbar__fill" style={{ width: `${(d.trades / maxTrades) * 100}%` }} />
              <span className="hbar__value">{d.trades}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="chart__note" aria-live="polite">
        Risking {current.risk}% of the account on each trade, it takes {current.trades} losses in a
        row to lose half of it.
      </p>
    </figure>
  )
}
