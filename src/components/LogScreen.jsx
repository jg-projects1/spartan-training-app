import { useState, useEffect, useRef } from 'react'
import { getLog, buildBackup, restoreBackup, lastBackup } from '../lib/trainingLog.js'
import Icon from './Icon.jsx'
import styles from './LogScreen.module.css'

export default function LogScreen() {
  const [log, setLog] = useState([])
  const [view, setView] = useState('recent') // 'recent' | 'progression'
  const [selectedExercise, setSelectedExercise] = useState(null)
  const [backupMsg, setBackupMsg] = useState('')
  const [backedUp, setBackedUp] = useState(lastBackup)
  const fileRef = useRef(null)

  // re-read from storage whenever this tab is opened, so it reflects ticks made on the Week tab
  useEffect(() => {
    setLog(getLog())
  }, [])

  const logged = log // every entry is a ticked exercise
  const totalLogged = logged.length
  const weeksTouched = new Set(logged.map(e => e.week)).size

  // group by exercise name for the progression view
  const byExercise = {}
  for (const e of logged) {
    if (!byExercise[e.exercise]) byExercise[e.exercise] = []
    byExercise[e.exercise].push(e)
  }
  const exerciseNames = Object.keys(byExercise).sort()

  const history = selectedExercise
    ? byExercise[selectedExercise].slice().sort((a, b) => a.week - b.week)
    : []

  async function exportLog() {
    const text = buildBackup()
    const name = `marathon-to-ultra-backup-${new Date().toISOString().slice(0, 10)}.json`
    const file = new File([text], name, { type: 'application/json' })
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'Marathon to Ultra backup' })
        setBackupMsg('Backup shared. Save it somewhere safe, like Files or Drive.')
        setBackedUp(lastBackup())
        return
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return
    }
    const url = URL.createObjectURL(file)
    const a = document.createElement('a')
    a.href = url
    a.download = name
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
    setBackupMsg(`Downloaded ${name}.`)
    setBackedUp(lastBackup())
  }

  async function importLog(e) {
    const file = e.target.files && e.target.files[0]
    e.target.value = ''
    if (!file) return
    const result = restoreBackup(await file.text())
    if (result.ok) {
      setLog(getLog())
      setBackupMsg(`Restored. ${result.added} new ticks added, ${result.total} in total.`)
    } else {
      setBackupMsg(result.error)
    }
  }

  const backupAge = backedUp ? Math.floor((Date.now() - new Date(backedUp).getTime()) / 86400000) : null
  const needsBackup = totalLogged > 0 && (backupAge === null || backupAge >= 14)

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <h1 className={styles.title}>Training log</h1>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statVal}>{totalLogged}</span>
            <span className={styles.statLabel}>exercises ticked</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>{weeksTouched}</span>
            <span className={styles.statLabel}>weeks with entries</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statVal}>{exerciseNames.length}</span>
            <span className={styles.statLabel}>exercises tracked</span>
          </div>
        </div>
      </div>

      <section className={styles.backup} aria-labelledby="backup-h">
        <h2 id="backup-h" className={styles.backupTitle}>Backup</h2>
        <p className={`${styles.backupText} ${needsBackup ? styles.backupWarn : ''}`}>
          {backedUp
            ? `Last backup ${backupAge === 0 ? 'today' : `${backupAge} day${backupAge === 1 ? '' : 's'} ago`}.`
            : 'Your log lives only on this phone. Back it up so a cleared browser or new phone does not lose it.'}
          {needsBackup && backedUp ? ' Time for a fresh one.' : ''}
        </p>
        <div className={styles.backupBtns}>
          <button className={styles.backupBtn} onClick={exportLog}>
            <Icon name="download" size={16} /> Back up
          </button>
          <button className={styles.backupBtn} onClick={() => fileRef.current && fileRef.current.click()}>
            <Icon name="upload" size={16} /> Restore
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" onChange={importLog} hidden />
        </div>
        <p className={styles.backupStatus} role="status">{backupMsg}</p>
      </section>

      <div className={styles.tabs}>
        <button
          className={`${styles.tabBtn} ${view === 'recent' ? styles.tabBtnActive : ''}`}
          onClick={() => setView('recent')}
        >
          Recent
        </button>
        <button
          className={`${styles.tabBtn} ${view === 'progression' ? styles.tabBtnActive : ''}`}
          onClick={() => setView('progression')}
        >
          Progression
        </button>
      </div>

      {view === 'recent' && (
        <div className={styles.list}>
          {logged.length === 0 && (
            <p className={styles.empty}>
              Nothing logged yet. Tick off exercises as you go on the Week tab and they will show up here.
            </p>
          )}
          {logged
            .slice()
            .sort((a, b) => b.ts - a.ts)
            .map(e => (
              <div key={e.id} className={styles.item}>
                <div className={styles.itemLeft}>
                  <span className={styles.itemName}>{e.exercise}</span>
                  <span className={styles.itemMeta}>
                    Week {e.week}{e.date ? ` · ${new Date(e.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}` : ''}{e.weight ? ` · ${e.weight}` : ''}
                  </span>
                </div>
                <Icon name="check" size={16} style={{ color: 'var(--accent)' }} />
              </div>
            ))}
        </div>
      )}

      {view === 'progression' && (
        <div className={styles.progression}>
          {exerciseNames.length === 0 && (
            <p className={styles.empty}>
              No exercises tracked yet. Log a weight against a ticked exercise on the Week tab to start building progression history here.
            </p>
          )}
          {exerciseNames.length > 0 && !selectedExercise && (
            <div className={styles.list}>
              {exerciseNames.map(name => {
                const h = byExercise[name]
                const latest = h.slice().sort((a, b) => b.week - a.week)[0]
                return (
                  <button key={name} className={styles.item} onClick={() => setSelectedExercise(name)}>
                    <div className={styles.itemLeft}>
                      <span className={styles.itemName}>{name}</span>
                      <span className={styles.itemMeta}>
                        {h.length} session{h.length !== 1 ? 's' : ''} logged
                        {latest.weight ? ` · last: ${latest.weight}` : ''}
                      </span>
                    </div>
                    <Icon name="chevron-right" size={16} style={{ color: 'var(--text3)' }} />
                  </button>
                )
              })}
            </div>
          )}
          {selectedExercise && (
            <div>
              <button className={styles.backBtn} onClick={() => setSelectedExercise(null)}>
                <Icon name="chevron-left" size={16} /> All exercises
              </button>
              <h2 className={styles.exerciseTitle}>{selectedExercise}</h2>
              <div className={styles.historyList}>
                {history.map((e, i) => (
                  <div key={e.id} className={styles.historyRow}>
                    <span className={styles.historyWeek}>Week {e.week}</span>
                    <span className={styles.historyWeight}>{e.weight || 'No weight logged'}</span>
                  </div>
                ))}
              </div>
              {history.length >= 2 && (
                <p className={styles.progressionNote}>
                  Logged across {history.length} sessions from week {history[0].week} to week {history[history.length - 1].week}. Use this to decide whether to add load, hold, or deload next time this comes up.
                </p>
              )}
            </div>
          )}
        </div>
      )}
      <p className={styles.version}>Version {__BUILD_ID__} · built {__BUILD_DATE__}</p>
    </div>
  )
}
