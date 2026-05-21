import { useState } from 'react'
import { EXERCISES } from '../data.js'
import styles from './LibraryScreen.module.css'

const FILTERS = ['all', 'strength', 'spartan', 'unconventional', 'mobility', 'pilates', 'running']

export default function LibraryScreen() {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(null)

  const items = EXERCISES.filter(e => {
    const matchCat = filter === 'all' || e.c === filter
    const q = query.toLowerCase()
    const matchQ = !q || e.n.toLowerCase().includes(q) || e.t.some(t => t.includes(q)) || e.d.toLowerCase().includes(q)
    return matchCat && matchQ
  })

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <h1 className={styles.title}>Exercise library</h1>
        <input
          className={styles.search}
          placeholder="Search exercises…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <div className={styles.filters}>
          {FILTERS.map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.filterBtnActive : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.list}>
        {items.length === 0 && (
          <p className={styles.empty}>No exercises found.</p>
        )}
        {items.map((ex, i) => (
          <div key={i} className={styles.card} onClick={() => setOpen(open === i ? null : i)}>
            <div className={styles.cardTop}>
              <span className={styles.exName}>{ex.n}</span>
              <span className={styles.catBadge}>{ex.c}</span>
            </div>
            <p className={styles.exDesc}>{ex.d}</p>
            <div className={styles.tags}>
              {ex.t.map((tag, ti) => (
                <span key={ti} className={styles.tag}>{tag}</span>
              ))}
            </div>
            {open === i && (
              <p className={styles.exDetail}>{ex.dt}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
