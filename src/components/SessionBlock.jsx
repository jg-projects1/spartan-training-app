import { useState } from 'react'
import { getLog, getEntry, upsertEntry, removeEntry } from '../lib/trainingLog.js'
import Icon from './Icon.jsx'
import { parseRest } from '../lib/rest.js'
import styles from './SessionBlock.module.css'

export default function SessionBlock({ block, defaultOpen = false, logKey, onLogChange, onRest }) {
  const [open, setOpen] = useState(defaultOpen)
  const [log, setLog] = useState(getLog)

  // logKey identifies this exact session (week + day) so entries don't collide across different days/weeks
  const canLog = !!logKey

  function toggle(exerciseName, volume) {
    const existing = canLog ? getEntry(log, logKey.week, logKey.day, exerciseName) : null
    if (existing) {
      setLog(removeEntry(logKey.week, logKey.day, exerciseName))
      onLogChange && onLogChange()
    } else {
      setLog(upsertEntry(logKey.week, logKey.day, exerciseName, '', ''))
      onLogChange && onLogChange()
      const secs = onRest ? parseRest(volume) : null
      if (secs) onRest(secs, exerciseName)
    }
  }

  function updateWeight(exerciseName, weight) {
    setLog(upsertEntry(logKey.week, logKey.day, exerciseName, weight, ''))
  }

  return (
    <div className={styles.block}>
      <button className={styles.header} onClick={() => setOpen(o => !o)}>
        <div className={styles.left}>
          <span className={styles.name}>{block.name}</span>
          <span className={styles.sub}>{block.sub}</span>
        </div>
        <div className={styles.right}>
          <span
            className={styles.badge}
            style={{ background: block.color.bg, color: block.color.text }}
          >
            {block.badge}
          </span>
          <Icon name={open ? 'chevron-up' : 'chevron-down'} size={16} style={{ color: 'var(--text3)', marginLeft: 6 }} />
        </div>
      </button>

      {open && (
        <div className={styles.body}>
          {block.exercises.map((ex, i) => {
            const name = ex[0]
            const entry = canLog ? getEntry(log, logKey.week, logKey.day, name) : null
            const done = !!entry
            return (
              <div key={i} className={`${styles.exRow} ${done ? styles.exRowDone : ''}`}>
                <button
                  className={styles.checkbox}
                  onClick={() => canLog && toggle(name, ex[1])}
                  aria-label={done ? 'Mark not done' : 'Mark done'}
                  disabled={!canLog}
                >
                  {done && <Icon name="check" size={14} style={{ position: 'relative', zIndex: 1 }} />}
                </button>
                <div className={styles.exInfo}>
                  <div className={styles.exTop}>
                    <span className={styles.exName}>{name}</span>
                    <span className={styles.exVol}>{ex[1]}</span>
                  </div>
                  <span className={styles.exCue}>{ex[2]}</span>
                  {done && canLog && (
                    <div className={styles.weightRow}>
                      <input
                        className={styles.weightInput}
                        type="text"
                        inputMode="decimal"
                        placeholder="Weight used (optional)"
                        value={entry.weight}
                        onChange={e => updateWeight(name, e.target.value)}
                      />
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
