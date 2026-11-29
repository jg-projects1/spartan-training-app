import { useEffect, useState } from 'react'
import { formatClock, beep } from '../lib/rest.js'
import styles from './RestTimer.module.css'

// rest = { endAt: ms timestamp, label: string, id: number } or null
export default function RestTimer({ rest, onChange }) {
  const [now, setNow] = useState(Date.now())
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    setFinished(false)
    if (!rest) return undefined
    const tick = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(tick)
  }, [rest && rest.id])

  const remaining = rest ? (rest.endAt - now) / 1000 : 0

  useEffect(() => {
    if (rest && remaining <= 0 && !finished) {
      setFinished(true)
      beep()
      if (navigator.vibrate) navigator.vibrate([200, 100, 200])
    }
  }, [rest, remaining, finished])

  if (!rest) return null

  return (
    <section className={`${styles.bar} ${finished ? styles.done : ''}`} aria-label="Rest timer">
      <div className={styles.info}>
        <span className={styles.label}>{finished ? 'Rest over' : 'Rest'}</span>
        <span className={styles.clock} role="timer" aria-live="off">
          {finished ? 'Go' : formatClock(remaining)}
        </span>
        <span className={styles.name}>{rest.label}</span>
      </div>
      <div className={styles.btns}>
        {!finished && (
          <button className={styles.btn} onClick={() => onChange({ ...rest, endAt: rest.endAt + 15000 })}>
            +15s
          </button>
        )}
        <button className={styles.btn} onClick={() => onChange(null)}>
          {finished ? 'Dismiss' : 'Skip'}
        </button>
      </div>
      <span className={styles.sr} role="status">{finished ? 'Rest over. Start your next set.' : ''}</span>
    </section>
  )
}
