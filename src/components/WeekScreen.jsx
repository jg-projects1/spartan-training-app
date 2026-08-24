import { useState } from 'react'
import { DAYS, EQUIPMENT_CONTEXT, RUN_WEEKS } from '../data.js'
import SessionBlock from './SessionBlock.jsx'
import styles from './WeekScreen.module.css'

const DAY_COLORS = {
  strength: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
  spartan: { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
  'run-easy': { bg: 'var(--green-bg)', text: 'var(--green-text)' },
  'run-quality': { bg: 'var(--green-bg)', text: 'var(--green-text)' },
  'run-easy2': { bg: 'var(--green-bg)', text: 'var(--green-text)' },
  'run-long': { bg: 'var(--green-bg)', text: 'var(--green-text)' },
  mobility: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
}

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// tags that are periodized by training phase rather than a week-by-week rotation
const PHASE_BASED_TAGS = new Set(['strength', 'spartan', 'run-easy', 'run-quality', 'run-easy2'])

function phaseIndex(week) {
  if (week <= 11) return 0   // Base:  weeks 1-11
  if (week <= 25) return 1   // Build: weeks 12-25
  return 2                   // Peak:  weeks 26-35
}

// Training plan starts Monday 24 Aug 2026 — used to auto-select the current week on load
const PLAN_START = new Date(2026, 7, 24) // month is 0-indexed, so 7 = August

function currentWeekFromToday(totalWeeks) {
  const now = new Date()
  const diffDays = Math.floor((now - PLAN_START) / (1000 * 60 * 60 * 24))
  const week = Math.floor(diffDays / 7) + 1
  return Math.min(Math.max(week, 1), totalWeeks)
}

export default function WeekScreen() {
  const [day, setDay] = useState(0)
  const [week, setWeek] = useState(() => currentWeekFromToday(RUN_WEEKS.length))
  const [aiResult, setAiResult] = useState({})
  const [loading, setLoading] = useState(false)

  const currentDay = DAYS[day]
  const isRunTag = currentDay.tag.startsWith('run-')
  const isLongRun = currentDay.tag === 'run-long'
  const isPhaseBased = PHASE_BASED_TAGS.has(currentDay.tag)

  const clampedWeek = Math.min(Math.max(week, 1), RUN_WEEKS.length)
  const runWeek = RUN_WEEKS[clampedWeek - 1]
  const pIdx = phaseIndex(clampedWeek)

  const peakMobility = pIdx === 2  // Peak phase: extra emphasis on the areas that break down under high mileage

  const longRunSession = runWeek ? {
    blocks: [
      {
        name: `${runWeek.t} — ${runWeek.km} km`,
        sub: `Week ${runWeek.w} of ${RUN_WEEKS.length} · ${runWeek.p} phase`,
        badge: runWeek.p,
        color: { bg: 'var(--green-bg)', text: 'var(--green-text)' },
        exercises: [
          ['Session', `${runWeek.km} km`, runWeek.d],
        ],
      },
      {
        name: 'Post-run mobility',
        sub: peakMobility ? '12 min — Peak phase, extra calf/IT band focus' : '10 min',
        badge: 'Recovery',
        color: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
        exercises: peakMobility ? [
          ['90/90 hip stretch', '90s/side', 'Hip priority after the week\'s biggest session'],
          ['Calf stretch against wall', '90s/side', 'High-mileage weeks load the Achilles most — don\'t skip this'],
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

  let currentSession
  if (isLongRun) {
    currentSession = longRunSession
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
        <h1 className={styles.appName}>Marathon Training</h1>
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
            >
              <span className={styles.dayLabel}>{DAY_LABELS[i]}</span>
              <i className={`ti ${d.icon}`} style={{ fontSize: 16, color: col.text }} aria-hidden="true" />
              <span className={styles.dayDot} style={{ background: col.text }} />
            </button>
          )
        })}
      </div>

      <div className={styles.sessionPanel}>
        <div className={styles.weekRow}>
          <span className={styles.weekLabel}>Week</span>
          <div className={styles.weekControls}>
            <button className={styles.weekBtn} onClick={() => setWeek(w => Math.max(1, w - 1))}>‹</button>
            <span className={styles.weekNum}>{week}</span>
            <button className={styles.weekBtn} onClick={() => setWeek(w => Math.min(RUN_WEEKS.length, w + 1))}>›</button>
          </div>
          <span className={styles.sessionBadge}>
            {runWeek?.date ? `w/c ${runWeek.date}` : ''}
          </span>
        </div>
        <div className={styles.sessionHeader}>
          <div>
            <h2 className={styles.sessionTitle}>{currentDay.title}</h2>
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
              <i className="ti ti-sparkles" aria-hidden="true" />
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
              <i className="ti ti-sparkles" aria-hidden="true" /> AI-generated session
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
