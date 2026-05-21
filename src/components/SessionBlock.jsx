import { useState } from 'react'
import styles from './SessionBlock.module.css'

export default function SessionBlock({ block, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className={styles.block}>
      <button className={styles.header} onClick={() => setOpen(o => !o)}>
        <div className={styles.left}>
          <span className={styles.name}>{block.name}</span>
          <span className={styles.sub}>{block.sub}</span>
        </div>
        <div className={styles.right}>
          <span
            className={styles.badge}
            style={{ background: block.color.bg, color: block.color.text }}
          >
            {block.badge}
          </span>
          <i
            className={`ti ${open ? 'ti-chevron-up' : 'ti-chevron-down'}`}
            style={{ fontSize: 16, color: 'var(--text3)', marginLeft: 6 }}
            aria-hidden="true"
          />
        </div>
      </button>

      {open && (
        <div className={styles.body}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Exercise</th>
                <th>Volume</th>
                <th>Cue</th>
              </tr>
            </thead>
            <tbody>
              {block.exercises.map((ex, i) => (
                <tr key={i}>
                  <td className={styles.exName}>{ex[0]}</td>
                  <td className={styles.exVol}>{ex[1]}</td>
                  <td className={styles.exCue}>{ex[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
