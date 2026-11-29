import { useEffect, useRef } from 'react'
import { PLAN_START, RUN_WEEKS } from '../data.js'
import { EVENTS, daysUntil } from '../lib/events.js'
import { weekOfDate, planWeeksDone } from '../lib/journey.js'
import Icon from './Icon.jsx'
import styles from './RouteScreen.module.css'

const fmt = d => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })

function when(days) {
  if (days < 0) return 'done'
  if (days === 0) return 'today'
  if (days === 1) return 'tomorrow'
  return `in ${days} days`
}

export default function RouteScreen({ onClose, todayLine }) {
  const closeRef = useRef(null)
  const now = new Date()
  useEffect(() => {
    closeRef.current && closeRef.current.focus()
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const done = planWeeksDone(now)
  const items = [
    { id: 'start', date: PLAN_START, title: 'Plan starts', sub: `${fmt(PLAN_START)} · week 1`, tag: done > 0 ? `${done} week${done === 1 ? '' : 's'} done` : when(daysUntil(PLAN_START, now)) },
    ...EVENTS.map(e => {
      const w = weekOfDate(e.date)
      const phase = RUN_WEEKS[Math.min(Math.max(w, 1), RUN_WEEKS.length) - 1].p
      return { id: e.id, date: e.date, title: e.name, sub: `${fmt(e.date)} · week ${w}, ${phase.toLowerCase()}`, tag: when(daysUntil(e.date, now)), event: true }
    }),
    { id: 'today', date: now, title: 'Today', sub: todayLine, now: true },
  ].sort((a, b) => a.date - b.date)
  const nowIdx = items.findIndex(i => i.now)
  const last = items.length - 1

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Your route to the marathon and the ultra">
      <div className={styles.top}>
        <div>
          <h2 className={styles.title}>Your route</h2>
          <p className={styles.sub}>{RUN_WEEKS.length} weeks, two events and a farm day</p>
        </div>
        <button ref={closeRef} className={styles.close} onClick={onClose}>Close</button>
      </div>
      <ol className={styles.list}>
        {items.map((it, i) => {
          const past = i < nowIdx
          const solid = i < nowIdx
          const isEnd = it.id === 'ultra'
          return (
            <li key={it.id} className={styles.item}>
              <span className={styles.rail} aria-hidden="true">
                {i !== last && <span className={`${styles.line} ${solid ? styles.lineSolid : ''}`} />}
                {it.now ? (
                  <span className={styles.nodeNow} />
                ) : past ? (
                  <span className={styles.nodeDone}><Icon name="check" size={14} strokeWidth={3.5} /></span>
                ) : isEnd ? (
                  <span className={styles.nodeEnd}><span /></span>
                ) : (
                  <span className={styles.node} />
                )}
              </span>
              <div className={styles.body}>
                <div className={styles.row}>
                  <span className={it.now ? styles.nowTitle : styles.itemTitle}>{it.title}</span>
                  {it.tag && <span className={styles.tag}>{it.tag}</span>}
                </div>
                <div className={styles.itemSub}>{it.sub}</div>
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
