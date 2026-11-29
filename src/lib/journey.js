import { RUN_WEEKS, PLAN_START } from '../data.js'
import { EVENTS, daysUntil } from './events.js'

const DAY = 86400000

export const marathon = EVENTS.find(e => e.id === 'marathon')
export const ultra = EVENTS.find(e => e.id === 'ultra')
export const TOTAL_DAYS = Math.round((ultra.date - PLAN_START) / DAY)

export function weekOfDate(date) {
  return Math.floor(Math.round((date - PLAN_START) / DAY) / 7) + 1
}

// 0 at the plan start (or before it), 1 on ultra day
export function progressAlong(now = new Date()) {
  const d = (now - PLAN_START) / DAY
  return Math.min(1, Math.max(0, d / TOTAL_DAYS))
}

export function marathonPos() {
  return Math.round((marathon.date - PLAN_START) / DAY) / TOTAL_DAYS
}

export function planWeeksDone(now = new Date()) {
  if (now < PLAN_START) return 0
  return Math.min(RUN_WEEKS.length, Math.floor((now - PLAN_START) / DAY / 7))
}

export function dayLabel(days, name) {
  if (days < 0) return `${name} done`
  if (days === 0) return `${name} today`
  if (days === 1) return `${name} tomorrow`
  return `${name} ${days} days`
}

export { daysUntil }
