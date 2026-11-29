// The big number on the session card: kilometres for runs, minutes for gym days.
// Returns { value, unit } or null when there is no honest single number to show.
const RANGE = '(\\d+(?:[–-]\\d+)?)'
const KM = new RegExp(`~?${RANGE}\\s*km\\b`, 'i')
const MIN = new RegExp(`~?${RANGE}\\s*min\\b(?!\\s*easy)`, 'i')

export function heroStat(session, tag, runWeek) {
  if (tag === 'run-long') return runWeek.km > 0 ? { value: String(runWeek.km), unit: 'km' } : null
  if (tag === 'run-b2b') return runWeek.sun > 0 ? { value: String(runWeek.sun), unit: 'km' } : null
  if (tag === 'rest') return null

  if (tag.startsWith('run-')) {
    for (const ex of session.blocks[0].exercises) {
      const km = ex[1].match(KM)
      if (km) return { value: km[1], unit: 'km' }
      const min = ex[1].match(MIN)
      if (min) return { value: min[1], unit: 'min' }
    }
    return null
  }

  // strength, hybrid, flex: add up the minutes shown on each block
  let total = 0
  for (const b of session.blocks) {
    const m = `${b.sub} ${b.name}`.match(/(\d+)\s*min/)
    if (!m) return null
    total += parseInt(m[1], 10)
  }
  return { value: String(total), unit: 'min' }
}

// One short line under the title: the main run cue, or the lifts and blocks in the session
export function heroLine(session, tag) {
  if (tag === 'rest') return 'Sleep, eat well, enjoy the day.'
  if (tag.startsWith('run-')) {
    const ex = session.blocks[0].exercises.slice().reverse().find(e => e[2] && e[2].length > 12) || session.blocks[0].exercises[0]
    return ex ? ex[2] : ''
  }
  const skip = new Set(['Warm-up', 'Start', 'Finish', 'Recovery'])
  const names = session.blocks.map(b => b.badge).filter(b => !skip.has(b))
  return names.join(', ')
}
