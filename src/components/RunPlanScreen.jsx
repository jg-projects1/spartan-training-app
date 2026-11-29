import { useState, useMemo, useEffect, useRef } from 'react'
import { RUN_WEEKS, PLAN_START } from '../data.js'
import RidgeChart from './RidgeChart.jsx'
import Icon from './Icon.jsx'
import styles from './RunPlanScreen.module.css'

// The plan week we are in right now, or 0 if the plan has not started or has finished
function activeWeek() {
  const days = Math.floor((new Date() - PLAN_START) / 86400000)
  if (days < 0) return 0
  const w = Math.floor(days / 7) + 1
  return w <= RUN_WEEKS.length ? w : 0
}

// Group consecutive weeks that share a phase
function buildPhases() {
  const out = []
  for (const w of RUN_WEEKS) {
    const last = out[out.length - 1]
    if (last && last.name === w.p) {
      last.to = w.w
      last.min = Math.min(last.min, w.wk)
      last.max = Math.max(last.max, w.wk)
      last.weeks.push(w)
    } else {
      out.push({ name: w.p, from: w.w, to: w.w, min: w.wk, max: w.wk, weeks: [w] })
    }
  }
  return out
}

const PHASE_LABEL = { Race: 'Race week' }

export default function RunPlanScreen() {
  const nowWeek = activeWeek()
  const phases = useMemo(buildPhases, [])
  const currentPhase = phases.findIndex(p => nowWeek >= p.from && nowWeek <= p.to)
  const [open, setOpen] = useState(() => (currentPhase >= 0 ? currentPhase : 0))
  const nowRef = useRef(null)
  const totalKm = Math.round(RUN_WEEKS.reduce((s, w) => s + w.wk, 0))
  const peakKm = Math.max(...RUN_WEEKS.map(w => w.wk))

  useEffect(() => {
    if (nowRef.current) nowRef.current.scrollIntoView({ block: 'center' })
    // only on first open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <h1 className={styles.title}>{RUN_WEEKS.length} weeks to the Ultra</h1>
        <p className={styles.note}>
          {nowWeek > 0 ? `Week ${nowWeek}. ` : ''}{totalKm.toLocaleString('en-GB')} km planned, peaking at {peakKm} km in a week.
          Saturday is your long run, Thursday your quality session, Tuesday an easy run, and Friday is a flex day.
          Easy means fully conversational.
        </p>
      </div>

      <RidgeChart nowWeek={nowWeek} phases={phases} />

      <div className={styles.list}>
        {phases.map((p, i) => {
          const isOpen = open === i
          const isCurrent = i === currentPhase
          const satMin = Math.min(...p.weeks.map(w => w.km))
          const satMax = Math.max(...p.weeks.map(w => w.km))
          return (
            <section key={p.name} className={styles.phase}>
              <h2 className={styles.phaseHead}>
                <button
                  className={styles.phaseBtn}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`phase-${i}`}
                >
                  <span className={styles.phaseText}>
                    <span className={`${styles.phaseName} ${isCurrent ? styles.phaseNow : ''}`}>{PHASE_LABEL[p.name] || p.name}</span>
                    <span className={styles.phaseSub}>
                      {p.from === p.to ? `Week ${p.from}` : `Weeks ${p.from}–${p.to}`} · {p.min === p.max ? `${p.max} km` : `${p.min}–${p.max} km`}
                    </span>
                  </span>
                  <Icon name={isOpen ? 'chevron-up' : 'chevron-down'} size={18} style={{ color: 'var(--text2)' }} />
                </button>
              </h2>
              {isOpen && (
                <div id={`phase-${i}`} className={styles.weeks}>
                  {p.weeks.map(w => {
                    const now = w.w === nowWeek
                    return (
                      <div
                        key={w.w}
                        ref={now ? nowRef : null}
                        className={`${styles.week} ${now ? styles.weekNow : ''}`}
                        aria-current={now ? 'date' : undefined}
                      >
                        <span className={styles.weekName}>Wk {w.w} · {w.date}</span>
                        <span className={styles.weekSat}>{w.km > 0 ? `Sat ${w.km} km` : 'Rest'}</span>
                        <span className={styles.weekBar}>
                          <span className={styles.bar} style={{ width: `${(w.wk / peakKm) * 100}%` }} />
                        </span>
                        <span className={styles.weekTot}>{w.wk}</span>
                        {now && <span className={styles.nowTag}>Now</span>}
                      </div>
                    )
                  })}
                  <p className={styles.phaseNote}>
                    Saturday long run {satMin === satMax ? `${satMax} km` : `${satMin}–${satMax} km`}. Numbers on the right are the week's total km.
                  </p>
                </div>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
