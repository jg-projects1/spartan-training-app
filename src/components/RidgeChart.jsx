import { RUN_WEEKS } from '../data.js'
import styles from './RidgeChart.module.css'

const W = 390
const H = 176
const TOP = 56
const BASE = 160

// Weekly distance drawn as a ridge. Past weeks are solid, the pin is where you are,
// and alternate phases get a faint band behind the ridge.
export default function RidgeChart({ nowWeek, phases }) {
  const n = RUN_WEEKS.length
  const vmax = 56
  const pts = RUN_WEEKS.map((w, i) => [(i * W) / (n - 1), BASE - (w.wk / vmax) * (BASE - TOP)])
  const area = (a, b) => {
    const p = pts.slice(a, b + 1)
    return `${p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')} ${p[p.length - 1][0].toFixed(1)},${BASE} ${p[0][0].toFixed(1)},${BASE}`
  }
  const cur = nowWeek > 0 ? nowWeek : 1
  const marathon = RUN_WEEKS.find(w => w.sT)
  const step = W / (n - 1)
  const [cx, cy] = pts[cur - 1]
  const flag = (x, y, text, anchor) => (
    <g>
      <line x1={x} y1={y - 4} x2={x} y2={y - 24} className={styles.flagLine} />
      <text x={x} y={y - 29} textAnchor={anchor} className={styles.flagText}>{text}</text>
    </g>
  )
  const peak = RUN_WEEKS.reduce((a, w) => (w.wk > a.wk ? w : a), RUN_WEEKS[0])
  const label = `Weekly running distance across ${n} weeks, peaking at ${peak.wk} km in week ${peak.w}. ` +
    `${nowWeek > 0 ? `You are in week ${nowWeek}. ` : ''}London Marathon in week ${marathon.w}, Spartan Ultra in week ${n}.`

  return (
    <figure className={styles.wrap}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className={styles.svg}>
        {phases.map((p, i) => i % 2 === 0 && (
          <rect
            key={p.name}
            x={Math.max(0, (p.from - 1) * step - step / 2)}
            y={TOP - 30}
            width={Math.min(W, p.to * step - step / 2) - Math.max(0, (p.from - 1) * step - step / 2)}
            height={BASE - TOP + 30}
            className={styles.band}
          />
        ))}
        <polygon points={area(cur - 1, n - 1)} className={styles.future} />
        {nowWeek > 0 && <polygon points={area(0, cur - 1)} className={styles.past} />}
        <polyline points={pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')} className={styles.edge} />
        {nowWeek > 0 && (
          <>
            <line x1={cx} y1={cy} x2={cx} y2={BASE} className={styles.pinLine} />
            <circle cx={cx} cy={cy} r="6" className={styles.pin} />
          </>
        )}
        {flag(pts[marathon.w - 1][0], pts[marathon.w - 1][1], 'Marathon', 'middle')}
        {flag(pts[n - 1][0] - 2, pts[n - 1][1], 'Ultra', 'end')}
      </svg>
      <div className={styles.axis} aria-hidden="true"><span>30 Nov</span><span>25 Apr</span><span>25 Sep</span></div>
    </figure>
  )
}
