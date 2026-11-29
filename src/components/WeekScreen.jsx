import { useState } from 'react'
import { DAYS, EQUIPMENT_CONTEXT, RUN_WEEKS, PLAN_START } from '../data.js'
import SessionBlock from './SessionBlock.jsx'
import Icon from './Icon.jsx'
import styles from './WeekScreen.module.css'

const DAY_COLORS = {
  strength: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
  spartan: { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
  'run-easy': { bg: 'var(--green-bg)', text: 'var(--green-text)' },
  'run-quality': { bg: 'var(--green-bg)', text: 'var(--green-text)' },
  'run-b2b': { bg: 'var(--teal-bg)', text: 'var(--teal-text)' },
  'run-long': { bg: 'var(--green-bg)', text: 'var(--green-text)' },
  mobility: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
}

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

export default function WeekScreen() {
  const [day, setDay] = useState(todayIndex)
  const [week, setWeek] = useState(() => currentWeekFromToday(RUN_WEEKS.length))
  const nowWeek = currentWeekFromToday(RUN_WEEKS.length)
  const nowDay = todayIndex()
  const isToday = week === nowWeek && day === nowDay
  const [aiResult, setAiResult] = useState({})
  const [loading, setLoading] = useState(false)

  const currentDay = DAYS[day]
  const isRunTag = currentDay.tag.startsWith('run-')
  const isLongRun = currentDay.tag === 'run-long'
  const isBackToBack = currentDay.tag === 'run-b2b'
  const isPhaseBased = PHASE_BASED_TAGS.has(currentDay.tag)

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

  let currentSession
  if (isLongRun) {
    currentSession = longRunSession
  } else if (isBackToBack) {
    currentSession = sundaySession
  } else if (isPhaseBased) {
    currentSession = currentDay.sessions[pIdx]
  } else {
    // mobility is the only remaining day type that still rotates by week
    currentSession = currentDay.sessions[(week - 1) % 8]
  }

  async function generateSession() {
    setLoading(true)
    setAiResult(prev => ({ ...prev, [day]: null }))
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{ role: 'user', content: currentDay.prompt(EQUIPMENT_CONTEXT) }],
        }),
      })
      const data = await res.json()
      const text = data.content?.map(c => c.text || '').join('') || 'Could not generate session. Please try again.'
      setAiResult(prev => ({ ...prev, [day]: text }))
    } catch {
      setAiResult(prev => ({ ...prev, [day]: 'Error connecting to AI. Please check your connection.' }))
    }
    setLoading(false)
  }

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <h1 className={styles.appName}>Marathon to Ultra</h1>
        <div className={styles.progressRow}>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${(clampedWeek / RUN_WEEKS.length) * 100}%` }}
            />
          </div>
          <span className={styles.progressLabel}>
            Week {clampedWeek} of {RUN_WEEKS.length} · {RUN_WEEKS.length - clampedWeek} to go
          </span>
        </div>
      </div>

      <div className={styles.dayGrid}>
        {DAYS.map((d, i) => {
          const col = DAY_COLORS[d.tag]
          return (
            <button
              key={i}
              className={`${styles.dayCard} ${day === i ? styles.dayCardActive : ''}`}
              onClick={() => setDay(i)}
              aria-pressed={day === i}
              aria-label={`${DAY_LABELS[i]}${i === nowDay && week === nowWeek ? ' (today)' : ''}: ${d.title}`}
            >
              <span className={styles.dayLabel}>{DAY_LABELS[i]}</span>
              <Icon name={d.icon} size={18} style={{ color: col.text }} />
              <span className={styles.dayDot} style={{ background: i === nowDay && week === nowWeek ? 'var(--accent)' : col.text }} />
            </button>
          )
        })}
      </div>

      <div className={styles.sessionPanel}>
        <div className={styles.weekRow}>
          <span className={styles.weekLabel}>Week</span>
          <div className={styles.weekControls}>
            <button className={styles.weekBtn} onClick={() => setWeek(w => Math.max(1, w - 1))} aria-label="Previous week" disabled={week <= 1}>
              <Icon name="chevron-left" size={18} />
            </button>
            <span className={styles.weekNum}>{week}</span>
            <button className={styles.weekBtn} onClick={() => setWeek(w => Math.min(RUN_WEEKS.length, w + 1))} aria-label="Next week" disabled={week >= RUN_WEEKS.length}>
              <Icon name="chevron-right" size={18} />
            </button>
          </div>
          {!isToday ? (
            <button className={styles.todayBtn} onClick={() => { setWeek(nowWeek); setDay(nowDay) }}>
              Today
            </button>
          ) : null}
          <span className={styles.sessionBadge}>
            {runWeek?.date ? `w/c ${runWeek.date}` : ''}
          </span>
        </div>
        <div className={styles.sessionHeader}>
          <div>
            <h2 className={styles.sessionTitle}>
              {isBackToBack
                ? (runWeek.sT ? 'Race day' : runWeek.sun > 0 ? 'Back-to-back run' : 'Rest day')
                : currentDay.title}
            </h2>
            <p className={styles.sessionMeta}>
              {isRunTag || isPhaseBased
                ? `${runWeek.p} phase · Week ${clampedWeek} · w/c ${runWeek.date}`
                : currentDay.meta}
            </p>
          </div>
          {!isRunTag && (
            <button
              className={styles.genBtn}
              onClick={generateSession}
              disabled={loading}
            >
              <Icon name="sparkles" size={14} />
              {loading ? 'Generating…' : aiResult[day] ? 'Regenerate' : 'AI session'}
            </button>
          )}
        </div>

        {loading && (
          <div className={styles.loadingBox}>
            <div className={styles.dots}>
              <span /><span /><span />
            </div>
            Claude is writing your session…
          </div>
        )}

        {!loading && !isRunTag && aiResult[day] && (
          <div className={styles.aiBox}>
            <div className={styles.aiBadge}>
              <Icon name="sparkles" size={14} /> AI-generated session
            </div>
            <pre className={styles.aiText}>{aiResult[day]}</pre>
            <button className={styles.clearBtn} onClick={() => setAiResult(prev => ({ ...prev, [day]: null }))}>
              Show default session
            </button>
          </div>
        )}

        {!loading && (isRunTag || !aiResult[day]) && currentSession.blocks.map((block, bi) => (
          <SessionBlock
            key={bi}
            block={block}
            defaultOpen={bi === 0}
            logKey={{ week: clampedWeek, day: `${day}-${currentDay.tag}` }}
          />
        ))}
      </div>
    </div>
  )
}
