import { useRegisterSW } from 'virtual:pwa-register/react'
import styles from './UpdatePrompt.module.css'

const HOUR = 60 * 60 * 1000

export default function UpdatePrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registration) {
      // An installed app can stay open for days, so look for a new version every hour
      if (registration) setInterval(() => registration.update(), HOUR)
    },
  })

  if (!needRefresh) return null

  return (
    <section className={styles.toast} role="alert" aria-label="Update available">
      <span className={styles.text}>New version ready.</span>
      <div className={styles.btns}>
        <button className={styles.btn} onClick={() => setNeedRefresh(false)}>Later</button>
        <button className={`${styles.btn} ${styles.primary}`} onClick={() => updateServiceWorker(true)}>
          Refresh
        </button>
      </div>
    </section>
  )
}
