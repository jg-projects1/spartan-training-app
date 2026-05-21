import { useState } from 'react'
import WeekScreen from './components/WeekScreen.jsx'
import RunPlanScreen from './components/RunPlanScreen.jsx'
import LibraryScreen from './components/LibraryScreen.jsx'
import LogScreen from './components/LogScreen.jsx'
import styles from './App.module.css'

const TABS = [
  { id: 'week', label: 'Week', icon: 'ti-calendar-week' },
  { id: 'run', label: 'Run plan', icon: 'ti-run' },
  { id: 'library', label: 'Library', icon: 'ti-books' },
  { id: 'log', label: 'Log', icon: 'ti-chart-bar' },
]

export default function App() {
  const [tab, setTab] = useState('week')

  return (
    <div className={styles.app}>
      <div className={styles.content}>
        {tab === 'week' && <WeekScreen />}
        {tab === 'run' && <RunPlanScreen />}
        {tab === 'library' && <LibraryScreen />}
        {tab === 'log' && <LogScreen />}
      </div>
      <nav className={styles.nav}>
        {TABS.map(t => (
          <button
            key={t.id}
            className={`${styles.navBtn} ${tab === t.id ? styles.navBtnActive : ''}`}
            onClick={() => setTab(t.id)}
          >
            <i className={`ti ${t.icon}`} aria-hidden="true" />
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
