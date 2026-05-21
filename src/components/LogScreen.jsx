import { useState } from 'react'
import styles from './LogScreen.module.css'

const INITIAL_LOG = [
  { id: 1, name: 'Upper strength', date: 'Today', duration: 57, type: 'strength' },
  { id: 2, name: 'Long run — 10 km', date: 'Thu', duration: 62, type: 'run' },
  { id: 3, name: 'Mobility & pilates', date: 'Fri', duration: 40, type: 'mobility' },
  { id: 4, name: 'Spartan conditioning', date: 'Tue', duration: 58, type: 'spartan' },
  { id: 5, name: 'Lower strength', date: 'Last Wed', duration: 55, type: 'strength' },
]

const TYPE_COLORS = {
  strength: { bg: 'var(--purple-bg)', text: 'var(--purple-text)' },
  spartan: { bg: 'var(--accent-bg)', text: 'var(--accent-text)' },
  run: { bg: 'var(--green-bg)', text: 'var(--green-text)' },
  mobility: { bg: 'var(--blue-bg)', text: 'var(--blue-text)' },
}

export default function LogScreen() {
  const [log, setLog] = useState(INITIAL_LOG)
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ name: '', duration: '', type: 'strength', notes: '' })

  const weekSessions = log.filter(l => ['Today', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].includes(l.date)).length
  const weekKm = log.filter(l => l.type === 'run' && l.name.includes('km')).reduce((s, l) => {
    const m = l.name.match(/(\d+)\s*km/)
    return s + (m ? parseInt(m[1]) : 0)
  }, 0)

  function addSession() {
    if (!form.name || !form.duration) return
    setLog(prev => [
      { id: Date.now(), name: form.name, date: 'Today', duration: parseInt(form.duration), type: form.type },
      ...prev,
    ])
    setForm({ name: '', duration: '', type: 'strength', notes: '' })
    setShowAdd(false)
  }

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <h1 className={styles.title}>Training log</h1>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statVal}>{weekSessions}</span>
            <span className={styles.statLabel}>this week</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>{weekKm > 0 ? `${weekKm} km` : '—'}</span>
            <span className={styles.statLabel}>km run</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>{log.length}</span>
            <span className={styles.statLabel}>total logged</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>6</span>
            <span className={styles.statLabel}>day streak</span>
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.addBtn} onClick={() => setShowAdd(s => !s)}>
          <i className={`ti ${showAdd ? 'ti-x' : 'ti-plus'}`} aria-hidden="true" />
          {showAdd ? 'Cancel' : 'Log session'}
        </button>
      </div>

      {showAdd && (
        <div className={styles.addForm}>
          <input
            className={styles.input}
            placeholder="Session name (e.g. Upper strength)"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          />
          <div className={styles.row}>
            <input
              className={styles.input}
              placeholder="Duration (min)"
              type="number"
              value={form.duration}
              onChange={e => setForm(f => ({ ...f, duration: e.target.value }))}
              style={{ flex: 1 }}
            />
            <select
              className={styles.select}
              value={form.type}
              onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
              style={{ flex: 1 }}
            >
              <option value="strength">Strength</option>
              <option value="spartan">Spartan</option>
              <option value="run">Run</option>
              <option value="mobility">Mobility</option>
            </select>
          </div>
          <button className={styles.saveBtn} onClick={addSession}>Save session</button>
        </div>
      )}

      <div className={styles.list}>
        {log.map(item => {
          const col = TYPE_COLORS[item.type]
          return (
            <div key={item.id} className={styles.item}>
              <div className={styles.itemLeft}>
                <span className={styles.itemName}>{item.name}</span>
                <span className={styles.itemMeta}>{item.date} · {item.duration} min</span>
              </div>
              <span className={styles.itemBadge} style={{ background: col.bg, color: col.text }}>
                {item.type}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
