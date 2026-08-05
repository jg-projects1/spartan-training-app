import { RUN_WEEKS } from '../data.js'
import styles from './RunPlanScreen.module.css'

const PHASE_COLORS = {
  Base: { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
  Build: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
  Peak: { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
}

export default function RunPlanScreen() {
  const totalKm = RUN_WEEKS.reduce((s, w) => s + w.km, 0)

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <h1 className={styles.title}>36-week marathon plan</h1>
        <p className={styles.note}>
          Thursday is your primary run day. Easy = fully conversational, zone 2.
          Tempo = comfortably hard. Long run = always easy pace with terrain variety for Spartan prep.
          Cutback every 4th week.
        </p>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statVal}>{totalKm}</span>
            <span className={styles.statLabel}>total km</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>16</span>
            <span className={styles.statLabel}>weeks</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>18</span>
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
                  <span className={styles.weekNum}>Week {w.w}</span>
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
