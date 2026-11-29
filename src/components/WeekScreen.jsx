import { useState } from 'react'
import { DAYS, RUN_WEEKS, PLAN_START } from '../data.js'
import { getSwaps, setSwap, getLog, dayProgress, setMany } from '../lib/trainingLog.js'
import { heroStat, heroLine } from '../lib/hero.js'
import RouteStrip from './RouteStrip.jsx'
import RouteScreen from './RouteScreen.jsx'
import SessionBlock from './SessionBlock.jsx'
import Icon from './Icon.jsx'
import styles from './WeekScreen.module.css'

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// tags that are periodized by training phase rather than a week-by-week rotation.
// Each week in RUN_WEEKS carries a `tier` (0 Base, 1 Build, 2 Marathon taper, 3 Recovery,
// 4 Ultra build/peak, 5 Ultra taper) that picks which session set these days use.
const PHASE_BASED_TAGS = new Set(['strength', 'spartan', 'run-easy', 'run-quality'])

// Plan start (Monday 30 Nov 2026) lives in data.js, used to auto-select the current week on load
function currentWeekFromToday(totalWeeks) {
  const now = new Date()
  const diffDays = Math.floor((now - PLAN_START) / (1000 * 60 * 60 * 24))
  const week = Math.floor(diffDays / 7) + 1
  return Math.min(Math.max(week, 1), totalWeeks)
}

// Monday = 0 ... Sunday = 6. Before the plan starts we open on Monday of week 1.
function todayIndex() {
  if (new Date() < PLAN_START) return 0
  return (new Date().getDay() + 6) % 7
}

export default function WeekScreen({ onRest }) {
  const [day, setDay] = useState(todayIndex)
  const [week, setWeek] = useState(() => currentWeekFromToday(RUN_WEEKS.length))
  const nowWeek = currentWeekFromToday(RUN_WEEKS.length)
  const nowDay = todayIndex()
  const isToday = week === nowWeek && day === nowDay
  const [swaps, setSwaps] = useState(getSwaps)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [log, setLogState] = useState(getLog)
  const refreshLog = () => setLogState(getLog())
  const [routeOpen, setRouteOpen] = useState(false)

  const clampedWeek = Math.min(Math.max(week, 1), RUN_WEEKS.length)
  const runWeek = RUN_WEEKS[clampedWeek - 1]
  const pIdx = runWeek.tier

  // Peak weeks: extra emphasis on the areas that break down under high mileage
  const peakMobility = runWeek.p === 'Peak' || runWeek.p === 'Ultra Peak'

  const longRunSession = runWeek ? {
    blocks: [
      {
        name: runWeek.km > 0 ? `${runWeek.t} · ${runWeek.km} km` : runWeek.t,
        sub: `Week ${runWeek.w} of ${RUN_WEEKS.length} · ${runWeek.p} phase`,
        badge: runWeek.p,
        color: { bg: 'var(--green-bg)', text: 'var(--green-text)' },
        exercises: [
          ['Session', runWeek.km > 0 ? `${runWeek.km} km` : 'Rest', runWeek.d],
        ],
      },
      {
        name: 'Post-run mobility',
        sub: peakMobility ? '12 min · Peak phase, extra calf/IT band focus' : '10 min',
        badge: 'Recovery',
        color: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
        exercises: peakMobility ? [
          ['90/90 hip stretch', '90s/side', 'Hip priority after the week\'s biggest session'],
          ['Calf stretch against wall', '90s/side', 'High-mileage weeks load the Achilles most. Don\'t skip this'],
          ['IT band foam roll or side-lying stretch', '60s/side', 'Common breakdown point once weekly volume peaks'],
          ['Legs up the wall', '3 min', 'Passive drainage after the long run'],
        ] : [
          ['90/90 hip stretch', '90s/side', 'Hip priority after the week\'s biggest session'],
          ['Calf stretch against wall', '60s/side', 'Achilles care'],
          ['Quad stretch, standing', '60s/side', 'Balance if needed'],
        ],
      },
    ],
  } : null

  // Sunday: rest day, an easy back-to-back run (ultra build weeks), or marathon race day
  const sundaySession = runWeek.sun > 0 ? {
    blocks: [
      {
        name: runWeek.sT ? `${runWeek.sT} · ${runWeek.sun} km` : `Easy back-to-back run · ${runWeek.sun} km`,
        sub: `Week ${runWeek.w} of ${RUN_WEEKS.length} · ${runWeek.p} phase`,
        badge: runWeek.sT ? 'Race day' : 'Back-to-back',
        color: { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
        exercises: [
          ['Session', `${runWeek.sun} km`, runWeek.sD || 'Easy and conversational on tired legs from Saturday. Walk the hills. This is time-on-feet practice, not a workout.'],
        ],
      },
    ],
  } : {
    blocks: [
      {
        name: 'Rest day',
        sub: `Week ${runWeek.w} of ${RUN_WEEKS.length} · ${runWeek.p} phase`,
        badge: 'Rest',
        color: { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
        exercises: [
          ['Full rest', 'All day', 'Sleep, eat well, enjoy the day. Adaptation happens while you rest.'],
        ],
      },
    ],
  }

  // What a given day shows this week, before any swap
  function planned(i) {
    const d = DAYS[i]
    if (d.tag === 'run-long') return longRunSession
    if (d.tag === 'run-b2b') return sundaySession
    if (PHASE_BASED_TAGS.has(d.tag)) return d.sessions[pIdx]
    // mobility is the only remaining day type that still rotates by week
    return d.sessions[(clampedWeek - 1) % 8]
  }

  function titleFor(i) {
    const d = DAYS[i]
    if (d.tag !== 'run-b2b') return d.title
    return runWeek.sT ? 'Race day' : runWeek.sun > 0 ? 'Back-to-back run' : 'Rest day'
  }

  function metaFor(i) {
    const d = DAYS[i]
    return d.tag.startsWith('run-') || PHASE_BASED_TAGS.has(d.tag)
      ? `${runWeek.p} phase · Week ${clampedWeek} · w/c ${runWeek.date}`
      : d.meta
  }

  // A swap says "on this day, this week, do source's session". -1 means a rest day.
  const swapKey = `${clampedWeek}-${day}`
  const source = swaps[swapKey] !== undefined ? swaps[swapKey] : day
  const isSwapped = source !== day
  const isRest = source === -1
  const currentSession = isRest ? REST_SESSION(runWeek) : planned(source)
  const sessionTitle = isRest ? 'Rest day' : titleFor(source)
  const sessionMeta = isRest ? `Week ${clampedWeek} · w/c ${runWeek.date}` : metaFor(source)
  const logTag = isRest ? 'rest' : DAYS[source].tag

  // Options in the picker: every other day's session this week, plus a rest day
  const options = DAYS.map((d, i) => i)
    .filter(i => i !== source && !(i === 6 && runWeek.sun === 0))
    .map(i => ({ i, label: titleFor(i), session: planned(i) }))

  // Completion per day, derived from ticks. Rest days have no status.
  const dayStatus = DAYS.map((d, i) => {
    const sw = swaps[`${clampedWeek}-${i}`]
    const src = sw !== undefined ? sw : i
    if (src === -1) return null
    if (DAYS[src].tag === 'run-b2b' && runWeek.sun === 0) return null
    const session = planned(src)
    const total = session.blocks.reduce((n, b) => n + b.exercises.length, 0)
    return dayProgress(log, clampedWeek, i, DAYS[src].tag, total)
  })
  const trainingDays = dayStatus.filter(Boolean)
  const completedDays = trainingDays.filter(s => s.done >= s.total).length
  const swappedCount = DAYS.filter((_, i) => swaps[`${clampedWeek}-${i}`] !== undefined).length

  function choose(src) {
    setSwaps(setSwap(clampedWeek, day, src))
    setPickerOpen(false)
  }

  // The big card: one number, one title, one button
  const sessionNames = currentSession.blocks.flatMap(b => b.exercises.map(e => e[0]))
  const ticked = sessionNames.filter(n => log.some(e => e.id === `${clampedWeek}__${day}-${logTag}__${n}`)).length
  const allDone = sessionNames.length > 0 && ticked === sessionNames.length
  const stat = heroStat(currentSession, isRest ? 'rest' : DAYS[source].tag, runWeek)
  const statLen = stat ? stat.value.length : 0
  const statSize = statLen <= 2 ? 128 : statLen <= 4 ? 96 : 68
  const weekStart = new Date(PLAN_START.getFullYear(), PLAN_START.getMonth(), PLAN_START.getDate() + (clampedWeek - 1) * 7 + day)
  const dateTitle = weekStart.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })

  function toggleAll() {
    setLogState(setMany(clampedWeek, `${day}-${logTag}`, sessionNames, !allDone))
  }

  const todayLine = `${DAYS[nowDay].title}, week ${nowWeek}`

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <div className={styles.headText}>
          <div className={styles.kicker}>Week {clampedWeek} · {runWeek.p}</div>
          <h1 className={styles.dateTitle}>{dateTitle}</h1>
        </div>
        <div className={styles.weekNav}>
          {!isToday && (
            <button className={styles.todayBtn} onClick={() => { setWeek(nowWeek); setDay(nowDay) }}>Today</button>
          )}
          <button className={styles.navBtn} onClick={() => setWeek(w => Math.max(1, w - 1))} aria-label="Previous week" disabled={week <= 1}>
            <Icon name="chevron-left" size={22} />
          </button>
          <button className={styles.navBtn} onClick={() => setWeek(w => Math.min(RUN_WEEKS.length, w + 1))} aria-label="Next week" disabled={week >= RUN_WEEKS.length}>
            <Icon name="chevron-right" size={22} />
          </button>
        </div>
      </div>

      <RouteStrip onOpen={() => setRouteOpen(true)} />
      {routeOpen && <RouteScreen onClose={() => setRouteOpen(false)} todayLine={todayLine} />}

      <div className={styles.dayGrid}>
        {DAYS.map((d, i) => {
          const sw = swaps[`${clampedWeek}-${i}`]
          const st = dayStatus[i]
          const complete = !!st && st.done >= st.total
          const started = !!st && st.done > 0 && !complete
          const iconName = sw === -1 ? 'moon' : sw !== undefined ? DAYS[sw].icon : d.icon
          const isNowDay = i === nowDay && week === nowWeek
          return (
            <button
              key={i}
              className={`${styles.dayCard} ${day === i ? styles.dayCardActive : ''}`}
              onClick={() => { setDay(i); setPickerOpen(false) }}
              aria-pressed={day === i}
              aria-label={`${DAY_LABELS[i]}${isNowDay ? ' (today)' : ''}: ${sw === -1 ? 'Rest day' : sw !== undefined ? DAYS[sw].title : d.title}${sw !== undefined ? ' (swapped)' : ''}${complete ? ', completed' : started ? ', started' : ''}`}
            >
              <span className={styles.dayLabel}>{DAY_LABELS[i]}</span>
              <Icon name={iconName} size={18} />
              {complete ? (
                <span className={styles.dayDone}><Icon name="check" size={10} strokeWidth={3.5} /></span>
              ) : (
                <span className={`${styles.dayDot} ${started ? styles.dayDotStarted : ''} ${isNowDay ? styles.dayDotNow : ''}`} />
              )}
            </button>
          )
        })}
      </div>

      <p className={styles.weekSummary} aria-live="polite">
        {completedDays} of {trainingDays.length} sessions done this week
        {swappedCount > 0 ? ` · ${swappedCount} swapped` : ''}
      </p>

      <section className={styles.hero} aria-label="Session">
        <div className={styles.heroMeta}>
          <span>{DAY_LABELS[day]} · {isRest ? 'Rest' : runWeek.p + ' phase'}</span>
        </div>
        {stat && (
          <div className={styles.heroStat}>
            <span className={styles.heroNum} style={{ fontSize: statSize }}>{stat.value}</span>
            <span className={styles.heroUnit}>{stat.unit}</span>
          </div>
        )}
        <h2 className={`${styles.heroTitle} ${stat ? '' : styles.heroTitleBig}`}>{sessionTitle}</h2>
        <p className={styles.heroSub}>{heroLine(currentSession, isRest ? 'rest' : DAYS[source].tag)}</p>
        <div className={styles.perf} />
        <div className={styles.heroActions}>
          <button className={`${styles.doneBtn} ${allDone ? styles.doneBtnOn : ''}`} onClick={toggleAll} aria-pressed={allDone}>
            {allDone ? <><Icon name="check" size={20} strokeWidth={3} /> Session done</> : 'Mark session done'}
          </button>
          <button
            className={styles.swapBtn}
            onClick={() => setPickerOpen(o => !o)}
            aria-expanded={pickerOpen}
            aria-controls="swap-picker"
          >
            <Icon name="arrows-exchange" size={16} />
            Swap
          </button>
        </div>
      </section>

      {isSwapped && (
        <div className={styles.swapNote}>
          <span>
            {isRest ? 'Rest day' : `${DAY_LABELS[source]}'s session`} swapped in for {DAY_LABELS[day]}, this week only.
          </span>
          <button className={styles.swapUndo} onClick={() => choose(null)}>Back to plan</button>
        </div>
      )}

      {pickerOpen && (
        <div id="swap-picker" className={styles.picker} role="group" aria-label={`Swap ${DAY_LABELS[day]}'s session`}>
          <p className={styles.pickerHelp}>
            Missed a session or short on time? Pick what to do on {DAY_LABELS[day]} this week. Ticks are saved
            against {DAY_LABELS[day]}, so nothing is double counted.
          </p>
          {options.map(o => (
            <button key={o.i} className={styles.pickerOption} onClick={() => choose(o.i)}>
              <span className={styles.pickerDay}>{DAY_LABELS[o.i]}</span>
              <span className={styles.pickerText}>
                <span className={styles.pickerTitle}>{o.label}</span>
                <span className={styles.pickerSub}>{(o.session.blocks.find(bl => bl.badge !== 'Warm-up') || o.session.blocks[0]).name}</span>
              </span>
            </button>
          ))}
          <button className={styles.pickerOption} onClick={() => choose(-1)} disabled={isRest}>
            <span className={styles.pickerDay}><Icon name="moon" size={16} /></span>
            <span className={styles.pickerText}>
              <span className={styles.pickerTitle}>Rest day</span>
              <span className={styles.pickerSub}>Take it off, no guilt</span>
            </span>
          </button>
        </div>
      )}

      <div className={styles.blocks}>
        {currentSession.blocks.map((block, bi) => (
          <SessionBlock
            key={`${clampedWeek}-${day}-${source}-${bi}`}
            block={block}
            defaultOpen={bi === 0}
            logKey={{ week: clampedWeek, day: `${day}-${logTag}` }}
            log={log}
            onLogChange={refreshLog}
            onRest={(secs, label) => onRest && onRest({ endAt: Date.now() + secs * 1000, label, id: Date.now() })}
          />
        ))}
      </div>
    </div>
  )
}

function REST_SESSION(runWeek) {
  return {
    blocks: [
      {
        name: 'Rest day',
        sub: `Week ${runWeek.w} · ${runWeek.p} phase`,
        badge: 'Rest',
        color: { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
        exercises: [
          ['Full rest', 'All day', 'Sleep, eat well, enjoy the day. Adaptation happens while you rest.'],
        ],
      },
    ],
  }
}
