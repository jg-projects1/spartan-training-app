// Pull the rest period out of a volume string like "4×5–6, 2 min" or "3×8, 90s".
// Returns seconds, or null when the exercise has no rest (runs, holds, carries).
export function parseRest(volume) {
  if (typeof volume !== 'string') return null
  const m = volume.match(/,\s*(\d+(?:\.\d+)?)\s*(min|sec|s)\b/i)
  if (!m) return null
  const n = parseFloat(m[1])
  const secs = Math.round(/^min/i.test(m[2]) ? n * 60 : n)
  // short values like "2s hold" are tempo or hold times, not rest
  return secs >= 20 ? secs : null
}

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export function beep() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.frequency.value = 880
    gain.gain.value = 0.15
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.35)
    osc.onended = () => ctx.close()
  } catch {
    // audio not available, vibration and the visual cue still work
  }
}
