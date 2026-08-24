const KEY = 'mt_training_log_v1'

export function getLog() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveLog(log) {
  try {
    localStorage.setItem(KEY, JSON.stringify(log))
  } catch {
    // storage unavailable (private browsing etc) — fail silently, app still works, just won't persist
  }
}

function entryId(week, day, exercise) {
  return `${week}__${day}__${exercise}`
}

export function getEntry(log, week, day, exercise) {
  return log.find(e => e.id === entryId(week, day, exercise)) || null
}

export function upsertEntry(week, day, exercise, weight, reps) {
  const log = getLog()
  const id = entryId(week, day, exercise)
  const idx = log.findIndex(e => e.id === id)
  const entry = { id, week, day, exercise, weight: weight || '', reps: reps || '', ts: Date.now() }
  if (idx >= 0) log[idx] = entry
  else log.unshift(entry)
  saveLog(log)
  return log
}

export function removeEntry(week, day, exercise) {
  const id = entryId(week, day, exercise)
  const log = getLog().filter(e => e.id !== id)
  saveLog(log)
  return log
}

// history of a specific exercise across all logged weeks, oldest first — for progression view
export function exerciseHistory(log, exercise) {
  return log
    .filter(e => e.exercise === exercise)
    .sort((a, b) => a.week - b.week)
}
