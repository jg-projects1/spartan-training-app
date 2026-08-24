import { RUN_WEEKS } from '../data.js'
import styles from './RunPlanScreen.module.css'

const PHASE_COLORS = {
  Base: { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
  Build: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
  Peak: { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
}

export default function RunPlanScreen() {
  const totalKm = RUN_WEEKS.reduce((s, w) => s + w.km, 0)
  const peakKm = Math.max(...RUN_WEEKS.map(w => w.km))
  const raceWeek = RUN_WEEKS[RUN_WEEKS.length - 1]

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <h1 className={styles.title}>{RUN_WEEKS.length}-week marathon plan</h1>
        <p className={styles.note}>
          Sunday is your long run, Thursday your quality/tempo session, Tuesday and Saturday easy runs.
          Easy = fully conversational, zone 2. Tempo = comfortably hard. Goal pace = actual target race pace,
          practiced inside longer runs from week 17 onward. Cutback roughly every 4th week.
          Race day: Sunday {raceWeek.date}.
        </p>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statVal}>{totalKm}</span>
            <span className={styles.statLabel}>total km</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>{RUN_WEEKS.length}</span>
            <span className={styles.statLabel}>weeks</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>{peakKm}</span>
            <span className={styles.statLabel}>peak km</span>
          </div>
        </div>
      </div>

      <div className={styles.list}>
        {RUN_WEEKS.map(w => {
          const col = PHASE_COLORS[w.p]
          return (
            <div key={w.w} className={styles.week}>
              <div className={styles.weekLeft}>
                <div className={styles.weekMeta}>
                  <span className={styles.weekNum}>Week {w.w} · w/c {w.date}</span>
                  <span className={styles.phaseBadge} style={{ background: col.bg, color: col.text }}>
                    {w.p}
                  </span>
                </div>
                <div className={styles.weekType}>{w.t}</div>
                <div className={styles.weekDetail}>{w.d}</div>
              </div>
              <div className={styles.weekKm}>
                <span className={styles.km}>{w.km}</span>
                <span className={styles.kmLabel}>km</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
