// v2 belongs to the 43-week Marathon to Ultra plan (starts 30 Nov 2026).
// Ticks from the earlier 35-week plan lived under v1 and map to different weeks, so they are
// moved once into an archive key instead of being shown against the wrong weeks.
const KEY = 'mt_training_log_v2'
const OLD_KEY = 'mt_training_log_v1'
const ARCHIVE_KEY = 'mt_training_log_v1_archive'

function migrateOldLog() {
  try {
    const old = localStorage.getItem(OLD_KEY)
    if (old !== null) {
      if (localStorage.getItem(ARCHIVE_KEY) === null) localStorage.setItem(ARCHIVE_KEY, old)
      localStorage.removeItem(OLD_KEY)
    }
  } catch {
    // storage unavailable
  }
}

export function getLog() {
  migrateOldLog()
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
  const entry = { id, week, day, exercise, weight: weight || '', reps: reps || '', ts: Date.now(), date: new Date().toISOString().slice(0, 10) }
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

// Session swaps: each week can reorder which session happens on which day.
// Stored as { "<week>": [src0, ... src6] }: entry i is the session (by its planned day
// index) done on day i, or -1 for a rest day. Missing weeks mean "as planned".
// Swapping two days exchanges their entries, so no session is duplicated or lost.
const SWAP_KEY = 'mt_session_swaps_v1'

// Older builds stored copies as { "<week>-<day>": sourceDay }. Turn those into exchanges.
function normalizeSwaps(raw) {
  const out = {}
  if (!raw || typeof raw !== 'object') return out
  const legacy = {}
  for (const [k, v] of Object.entries(raw)) {
    if (Array.isArray(v)) {
      if (v.length === 7 && v.every(n => Number.isInteger(n) && n >= -1 && n <= 6)) out[k] = v
    } else if (/^\d+-\d$/.test(k) && Number.isInteger(v)) {
      const [w, d] = k.split('-')
      ;(legacy[w] = legacy[w] || []).push([Number(d), v])
    }
  }
  for (const [w, entries] of Object.entries(legacy)) {
    if (out[w]) continue
    const arr = [0, 1, 2, 3, 4, 5, 6]
    for (const [d, src] of entries) {
      if (src === -1) arr[d] = -1
      else if (src >= 0 && src <= 6) [arr[d], arr[src]] = [arr[src], arr[d]]
    }
    if (arr.some((n, i) => n !== i)) out[w] = arr
  }
  return out
}

export function getSwaps() {
  try {
    const raw = localStorage.getItem(SWAP_KEY)
    return raw ? normalizeSwaps(JSON.parse(raw)) : {}
  } catch {
    return {}
  }
}

function saveSwaps(swaps) {
  for (const w of Object.keys(swaps)) {
    if (swaps[w].every((n, i) => n === i)) delete swaps[w]
  }
  try {
    localStorage.setItem(SWAP_KEY, JSON.stringify(swaps))
  } catch {
    // storage unavailable: the swap just won't persist
  }
  return swaps
}

// The week's order: entry i is the session done on day i
export function weekOrder(swaps, week) {
  return swaps[week] ? [...swaps[week]] : [0, 1, 2, 3, 4, 5, 6]
}

// Exchange what two days hold this week
export function swapDays(week, a, b) {
  const swaps = getSwaps()
  const arr = weekOrder(swaps, week)
  ;[arr[a], arr[b]] = [arr[b], arr[a]]
  swaps[week] = arr
  return saveSwaps(swaps)
}

// Turn one day into a rest day (its session is skipped this week)
export function makeRest(week, day) {
  const swaps = getSwaps()
  const arr = weekOrder(swaps, week)
  arr[day] = -1
  swaps[week] = arr
  return saveSwaps(swaps)
}

// Put the whole week back to the plan
export function resetWeek(week) {
  const swaps = getSwaps()
  delete swaps[week]
  return saveSwaps(swaps)
}

// ---- Backup and restore ----
const BACKUP_KEY = 'mt_last_backup'

export function lastBackup() {
  try {
    return localStorage.getItem(BACKUP_KEY)
  } catch {
    return null
  }
}

export function buildBackup() {
  const payload = {
    app: 'marathon-to-ultra',
    version: 2,
    exportedAt: new Date().toISOString(),
    log: getLog(),
    swaps: getSwaps(),
  }
  try {
    localStorage.setItem(BACKUP_KEY, payload.exportedAt)
  } catch {
    // ignore
  }
  return JSON.stringify(payload, null, 2)
}

// Merge a backup into what is on this device. For the same tick, the newer one wins.
export function restoreBackup(text) {
  let data
  try {
    data = JSON.parse(text)
  } catch {
    return { ok: false, error: 'That file is not a valid backup.' }
  }
  if (!data || data.app !== 'marathon-to-ultra' || !Array.isArray(data.log)) {
    return { ok: false, error: 'That file is not a Marathon to Ultra backup.' }
  }
  const byId = new Map(getLog().map(e => [e.id, e]))
  let added = 0
  for (const e of data.log) {
    if (!e || typeof e.id !== 'string' || typeof e.week !== 'number') continue
    const have = byId.get(e.id)
    if (!have) added++
    if (!have || (e.ts || 0) > (have.ts || 0)) byId.set(e.id, e)
  }
  const merged = [...byId.values()].sort((a, b) => (b.ts || 0) - (a.ts || 0))
  const swaps = { ...normalizeSwaps(data.swaps), ...getSwaps() }
  try {
    localStorage.setItem(KEY, JSON.stringify(merged))
    localStorage.setItem(SWAP_KEY, JSON.stringify(swaps))
  } catch {
    return { ok: false, error: 'Could not save to this device.' }
  }
  return { ok: true, added, total: merged.length }
}

// ---- Day completion, derived from ticks ----
// Returns { done, total } for one day in one week. `tag` is the session tag shown that day.
export function dayProgress(log, week, day, tag, total) {
  const prefix = `${week}__${day}-${tag}__`
  const done = log.filter(e => e.id.startsWith(prefix)).length
  return { done, total }
}

// Tick or untick a whole session at once (the "Mark session done" button).
export function setMany(week, day, names, on) {
  let log = getLog()
  const ids = new Set(names.map(n => entryId(week, day, n)))
  log = log.filter(e => !ids.has(e.id))
  if (on) {
    const now = Date.now()
    const date = new Date().toISOString().slice(0, 10)
    const added = names.map((exercise, i) => ({
      id: entryId(week, day, exercise), week, day, exercise, weight: '', reps: '', ts: now + i, date,
    }))
    log = [...added.reverse(), ...log]
  }
  saveLog(log)
  return log
}
