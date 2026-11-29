import { EVENTS, daysUntil } from '../lib/events.js'
import { progressAlong, marathonPos } from '../lib/journey.js'
import styles from './RouteStrip.module.css'

const W = 360

export default function RouteStrip({ onOpen }) {
  const now = new Date()
  const p = progressAlong(now)
  const mp = marathonPos()
  const mDays = daysUntil(EVENTS.find(e => e.id === 'marathon').date, now)
  const uDays = daysUntil(EVENTS.find(e => e.id === 'ultra').date, now)
  const px = p * W
  const short = d => (d < 0 ? 'done' : d === 0 ? 'today' : d === 1 ? 'tomorrow' : `${d} days`)
  const aria = `Marathon ${short(mDays)} Ultra ${short(uDays)}. Open your route.`

  return (
    <button className={styles.strip} onClick={onOpen} aria-label={aria}>
      <svg viewBox={`0 0 ${W + 20} 30`} className={styles.svg} aria-hidden="true">
        <g transform="translate(10,0)">
          <line x1="0" y1="14" x2={W} y2="14" className={styles.track} />
          <line x1="0" y1="14" x2={px} y2="14" className={styles.done} />
          <circle cx={mp * W} cy="14" r="6" className={styles.marker} />
          <circle cx={W} cy="14" r="7" className={styles.marker} />
          <circle cx={W} cy="14" r="2.5" className={styles.dot} />
          <circle cx={px} cy="14" r="6.5" className={styles.pin} />
        </g>
      </svg>
      <span className={styles.labels} aria-hidden="true">
        <span className={styles.lab} style={{ left: `${mp * 100}%` }}>
          Marathon <b>{short(mDays)}</b>
        </span>{' '}
        <span className={styles.labEnd}>
          Ultra <b>{short(uDays)}</b>
        </span>
      </span>
    </button>
  )
}
