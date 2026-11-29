// Key dates the plan is built around (local dates, months are 0-based)
export const EVENTS = [
  { id: 'farm', name: 'Farm Olympics', date: new Date(2027, 3, 3) },
  { id: 'marathon', name: 'London Marathon', date: new Date(2027, 3, 25) },
  { id: 'ultra', name: 'Spartan Ultra 50km', date: new Date(2027, 8, 25) },
]

function startOfDay(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

export function daysUntil(date, now = new Date()) {
  return Math.round((startOfDay(date) - startOfDay(now)) / 86400000)
}

export function countdownText(days) {
  if (days === 0) return 'today'
  if (days === 1) return 'tomorrow'
  return `in ${days} days`
}

// The next event that has not passed yet, or null
export function nextEvent(now = new Date()) {
  return EVENTS.find(e => daysUntil(e.date, now) >= 0) || null
}
