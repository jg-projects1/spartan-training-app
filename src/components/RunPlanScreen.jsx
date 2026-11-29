import { useEffect, useRef } from 'react'
import { RUN_WEEKS, PLAN_START } from '../data.js'
import VolumeChart from './VolumeChart.jsx'
import { EVENTS, daysUntil, countdownText } from '../lib/events.js'
import styles from './RunPlanScreen.module.css'

const PHASE_COLORS = {
  Base: { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
  Build: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
  Peak: { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
  Taper: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
  Recovery: { bg: 'var(--green-bg)', text: 'var(--green-text)' },
  'Ultra Build': { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
  'Ultra Peak': { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
  'Ultra Taper': { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
  Race: { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
}

// The plan week we are in right now, or 0 if the plan has not started or has finished
function activeWeek() {
  const days = Math.floor((new Date() - PLAN_START) / 86400000)
  if (days < 0) return 0
  const w = Math.floor(days / 7) + 1
  return w <= RUN_WEEKS.length ? w : 0
}

export default function RunPlanScreen() {
  const nowWeek = activeWeek()
  const nowRef = useRef(null)
  useEffect(() => {
    if (nowRef.current) nowRef.current.scrollIntoView({ block: 'center' })
  }, [])
  const totalKm = Math.round(RUN_WEEKS.reduce((s, w) => s + w.wk, 0))
  const peakKm = Math.max(...RUN_WEEKS.map(w => w.wk))

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <h1 className={styles.title}>{RUN_WEEKS.length}-week marathon to ultra plan</h1>
        <p className={styles.note}>
          Saturday is your long run, Thursday your quality session, Tuesday an easy run. Friday is a flex day,
          also your make-up slot if a session was missed. Sunday is rest, or an easy back-to-back run in the
          ultra build weeks. Short on time? Keep Saturday and Thursday, and swap Tuesday for 30 min on the rower or bike.
          Easy = fully conversational. Cutback roughly every 4th week.
        </p>
        <ul className={styles.events}>
          {EVENTS.map(e => {
            const d = daysUntil(e.date)
            return (
              <li key={e.id}>
                <span>{e.name}</span>
                <span>
                  {e.date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}
                  {d >= 0 ? ` · ${countdownText(d)}` : ' · done'}
                </span>
              </li>
            )
          })}
        </ul>
        <VolumeChart nowWeek={nowWeek} />
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statVal}>{totalKm}</span>
            <span className={styles.statLabel}>training km</span>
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
            <div
              key={w.w}
              ref={w.w === nowWeek ? nowRef : null}
              className={`${styles.week} ${w.w === nowWeek ? styles.weekNow : ''}`}
              aria-current={w.w === nowWeek ? 'date' : undefined}
            >
              <div className={styles.weekLeft}>
                <div className={styles.weekMeta}>
                  <span className={styles.weekNum}>Week {w.w} · w/c {w.date}{w.w === nowWeek ? ' · This week' : ''}</span>
                  <span className={styles.phaseBadge} style={{ background: col.bg, color: col.text }}>
                    {w.p}
                  </span>
                </div>
                <div className={styles.weekType}>{w.t}</div>
                <div className={styles.weekDetail}>{w.d}</div>
                <div className={styles.weekDetail}>
                  {w.sun > 0 && !w.sT ? `Sun ${w.sun} km · ` : ''}Week total about {w.wk} km
                </div>
              </div>
              <div className={styles.weekKm}>
                <span className={styles.km}>{w.km}</span>
                <span className={styles.kmLabel}>km Sat</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
