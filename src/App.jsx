import { useState } from 'react'
import WeekScreen from './components/WeekScreen.jsx'
import RunPlanScreen from './components/RunPlanScreen.jsx'
import LogScreen from './components/LogScreen.jsx'
import Icon from './components/Icon.jsx'
import styles from './App.module.css'

const TABS = [
  { id: 'week', label: 'Week', icon: 'ti-calendar-week' },
  { id: 'run', label: 'Run plan', icon: 'ti-run' },
  { id: 'log', label: 'Log', icon: 'ti-chart-bar' },
]

export default function App() {
  const [tab, setTab] = useState('week')

  return (
    <div className={styles.app}>
      <main className={styles.content} tabIndex={0}>
        {tab === 'week' && <WeekScreen />}
        {tab === 'run' && <RunPlanScreen />}
        {tab === 'log' && <LogScreen />}
      </main>
      <nav className={styles.nav} aria-label="Main">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`${styles.navBtn} ${tab === t.id ? styles.navBtnActive : ''}`}
            onClick={() => setTab(t.id)}
            aria-current={tab === t.id ? 'page' : undefined}
          >
            <Icon name={t.icon} size={22} />
            <span>{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
