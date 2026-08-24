import { useState, useEffect } from 'react'
import { getLog } from '../lib/trainingLog.js'
import styles from './LogScreen.module.css'

export default function LogScreen() {
  const [log, setLog] = useState([])
  const [view, setView] = useState('recent') // 'recent' | 'progression'
  const [selectedExercise, setSelectedExercise] = useState(null)

  // re-read from storage whenever this tab is opened, so it reflects ticks made on the Week tab
  useEffect(() => {
    setLog(getLog())
  }, [])

  const logged = log.filter(e => e.weight !== '' || e.reps !== '' || true) // any ticked entry counts
  const totalLogged = logged.length
  const weeksTouched = new Set(logged.map(e => e.week)).size

  // group by exercise name for the progression view
  const byExercise = {}
  for (const e of logged) {
    if (!byExercise[e.exercise]) byExercise[e.exercise] = []
    byExercise[e.exercise].push(e)
  }
  const exerciseNames = Object.keys(byExercise).sort()

  const history = selectedExercise
    ? byExercise[selectedExercise].slice().sort((a, b) => a.week - b.week)
    : []

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <h1 className={styles.title}>Training log</h1>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statVal}>{totalLogged}</span>
            <span className={styles.statLabel}>exercises ticked</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>{weeksTouched}</span>
            <span className={styles.statLabel}>weeks with entries</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>{exerciseNames.length}</span>
            <span className={styles.statLabel}>exercises tracked</span>
          </div>
        </div>
      </div>

      <div className={styles.tabs}>
        <button
          className={`${styles.tabBtn} ${view === 'recent' ? styles.tabBtnActive : ''}`}
          onClick={() => setView('recent')}
        >
          Recent
        </button>
        <button
          className={`${styles.tabBtn} ${view === 'progression' ? styles.tabBtnActive : ''}`}
          onClick={() => setView('progression')}
        >
          Progression
        </button>
      </div>

      {view === 'recent' && (
        <div className={styles.list}>
          {logged.length === 0 && (
            <p className={styles.empty}>
              Nothing logged yet — tick off exercises as you go on the Week tab, and they'll show up here.
            </p>
          )}
          {logged
            .slice()
            .sort((a, b) => b.ts - a.ts)
            .map(e => (
              <div key={e.id} className={styles.item}>
                <div className={styles.itemLeft}>
                  <span className={styles.itemName}>{e.exercise}</span>
                  <span className={styles.itemMeta}>
                    Week {e.week}{e.weight ? ` · ${e.weight}` : ''}
                  </span>
                </div>
                <i className="ti ti-check" style={{ color: 'var(--accent)', fontSize: 16 }} aria-hidden="true" />
              </div>
            ))}
        </div>
      )}

      {view === 'progression' && (
        <div className={styles.progression}>
          {exerciseNames.length === 0 && (
            <p className={styles.empty}>
              No exercises tracked yet. Log a weight against a ticked exercise on the Week tab to start building progression history here.
            </p>
          )}
          {exerciseNames.length > 0 && !selectedExercise && (
            <div className={styles.list}>
              {exerciseNames.map(name => {
                const h = byExercise[name]
                const latest = h.slice().sort((a, b) => b.week - a.week)[0]
                return (
                  <button key={name} className={styles.item} onClick={() => setSelectedExercise(name)}>
                    <div className={styles.itemLeft}>
                      <span className={styles.itemName}>{name}</span>
                      <span className={styles.itemMeta}>
                        {h.length} session{h.length !== 1 ? 's' : ''} logged
                        {latest.weight ? ` · last: ${latest.weight}` : ''}
                      </span>
                    </div>
                    <i className="ti ti-chevron-right" style={{ color: 'var(--text3)', fontSize: 16 }} aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          )}
          {selectedExercise && (
            <div>
              <button className={styles.backBtn} onClick={() => setSelectedExercise(null)}>
                <i className="ti ti-chevron-left" aria-hidden="true" /> All exercises
              </button>
              <h2 className={styles.exerciseTitle}>{selectedExercise}</h2>
              <div className={styles.historyList}>
                {history.map((e, i) => (
                  <div key={e.id} className={styles.historyRow}>
                    <span className={styles.historyWeek}>Week {e.week}</span>
                    <span className={styles.historyWeight}>{e.weight || '— no weight logged'}</span>
                  </div>
                ))}
              </div>
              {history.length >= 2 && (
                <p className={styles.progressionNote}>
                  Logged across {history.length} sessions from week {history[0].week} to week {history[history.length - 1].week} — use this to decide whether to add load, hold, or deload next time this comes up.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
