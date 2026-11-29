import { RUN_WEEKS } from '../data.js'
import styles from './VolumeChart.module.css'

const PHASE_FILL = {
  Base: 'var(--teal-text)',
  Build: 'var(--purple-text)',
  Peak: 'var(--accent-text)',
  Taper: 'var(--blue-text)',
  Recovery: 'var(--green-text)',
  'Ultra Build': 'var(--purple-text)',
  'Ultra Peak': 'var(--accent-text)',
  'Ultra Taper': 'var(--blue-text)',
  Race: 'var(--accent-text)',
}

const W = 344
const H = 130
const TOP = 16
const BASE = 112
const LEFT = 22

export default function VolumeChart({ nowWeek }) {
  const peak = Math.max(...RUN_WEEKS.map(w => w.wk))
  const top = Math.ceil(peak / 10) * 10
  const slot = (W - LEFT) / RUN_WEEKS.length
  const bar = slot * 0.7
  const y = v => BASE - (v / top) * (BASE - TOP)
  const marathon = RUN_WEEKS.find(w => w.sT)
  const peakWeek = RUN_WEEKS.find(w => w.wk === peak)
  const label = `Weekly running distance by week. Peaks at ${peak} km in week ${peakWeek.w}. ` +
    `London Marathon in week ${marathon ? marathon.w : ''}, Spartan Ultra in week ${RUN_WEEKS.length}.`

  return (
    <figure className={styles.wrap}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className={styles.svg}>
        {[0, top / 2, top].map(v => (
          <g key={v}>
            <line x1={LEFT} x2={W} y1={y(v)} y2={y(v)} stroke="var(--border)" strokeWidth="0.5" />
            <text x={LEFT - 4} y={y(v) + 3} textAnchor="end" className={styles.axis}>{v}</text>
          </g>
        ))}
        {RUN_WEEKS.map((w, i) => {
          const x = LEFT + i * slot + (slot - bar) / 2
          const isNow = w.w === nowWeek
          return (
            <rect
              key={w.w}
              x={x}
              y={y(w.wk)}
              width={bar}
              height={BASE - y(w.wk)}
              rx="1.5"
              fill={PHASE_FILL[w.p] || 'var(--text3)'}
              opacity={nowWeek && !isNow ? 0.55 : 1}
              stroke={isNow ? 'var(--text)' : 'none'}
              strokeWidth="1.5"
            />
          )
        })}
        {marathon && (
          <g>
            <text x={LEFT + (marathon.w - 0.5) * slot} y={BASE + 12} textAnchor="middle" className={styles.tag}>M</text>
          </g>
        )}
        <text x={LEFT + (RUN_WEEKS.length - 0.5) * slot} y={BASE + 12} textAnchor="middle" className={styles.tag}>U</text>
        <text x={LEFT + 0.5 * slot} y={BASE + 12} textAnchor="middle" className={styles.axis}>1</text>
      </svg>
      <figcaption className={styles.caption}>
        Weekly km. M is the London Marathon, U is the Spartan Ultra. Dips are recovery and taper weeks.
      </figcaption>
    </figure>
  )
}
