import { useState } from 'react'
import { DAYS, PHASES, EQUIPMENT_CONTEXT } from '../data.js'
import SessionBlock from './SessionBlock.jsx'
import styles from './WeekScreen.module.css'

const DAY_COLORS = {
  strength: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
  spartan: { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
  run: { bg: 'var(--green-bg)', text: 'var(--green-text)' },
  mobility: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
}

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

export default function WeekScreen() {
  const [phase, setPhase] = useState(0)
  const [day, setDay] = useState(0)
  const [week, setWeek] = useState(1)
  const [aiResult, setAiResult] = useState({})
  const [loading, setLoading] = useState(false)

  const currentDay = DAYS[day]
  const sessionIndex = (week - 1) % 8
  const currentSession = currentDay.sessions[sessionIndex]
  const tagColor = DAY_COLORS[currentDay.tag]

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
        <h1 className={styles.appName}>Spartan Training</h1>
        <div className={styles.phaseRow}>
          <span className={styles.phaseName}>{PHASES[phase].name}</span>
          <div className={styles.phasePills}>
            {PHASES.map((p, i) => (
              <button
                key={i}
                className={`${styles.phasePill} ${phase === i ? styles.phasePillActive : ''}`}
                onClick={() => setPhase(i)}
              >
                {p.name.split(' ')[0]}
              </button>
            ))}
          </div>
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
              <i className={`ti ${d.icon}`} style={{ fontSize: 18, color: col.text, margin: '4px 0' }} aria-hidden="true" />
              <span className={styles.dayName}>{d.title}</span>
              <span className={styles.dayTag} style={{ background: col.bg, color: col.text }}>
                {d.tag}
              </span>
            </button>
          )
        })}
      </div>

      <div className={styles.kitBar}>
        <i className="ti ti-tool" style={{ fontSize: 14 }} aria-hidden="true" />
        Barbell (100kg max) · Light DBs · 18kg box · Bands · Pull-up bar · Platform
      </div>

      <div className={styles.sessionPanel}>
        <div className={styles.weekRow}>
          <span className={styles.weekLabel}>Week</span>
          <div className={styles.weekControls}>
            <button className={styles.weekBtn} onClick={() => setWeek(w => Math.max(1, w - 1))}>‹</button>
            <span className={styles.weekNum}>{week}</span>
            <button className={styles.weekBtn} onClick={() => setWeek(w => w + 1)}>›</button>
          </div>
          <span className={styles.sessionBadge}>Session {sessionIndex + 1} of 8</span>
        </div>
        <div className={styles.sessionHeader}>
          <div>
            <h2 className={styles.sessionTitle}>{currentDay.title}</h2>
            <p className={styles.sessionMeta}>{currentDay.meta}</p>
          </div>
          <button
            className={styles.genBtn}
            onClick={generateSession}
            disabled={loading}
          >
            <i className="ti ti-sparkles" aria-hidden="true" />
            {loading ? 'Generating…' : aiResult[day] ? 'Regenerate' : 'AI session'}
          </button>
        </div>

        {loading && (
          <div className={styles.loadingBox}>
            <div className={styles.dots}>
              <span /><span /><span />
            </div>
            Claude is writing your session…
          </div>
        )}

        {!loading && aiResult[day] && (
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

        {!loading && !aiResult[day] && currentSession.blocks.map((block, bi) => (
          <SessionBlock key={bi} block={block} defaultOpen={bi === 0} />
        ))}
      </div>
    </div>
  )
}
