// The forgiveness layer. This module decides everything the app says about
// time passing, and it follows one rule: gaps, misses, and broken chains are
// never counted, stored, or mentioned. This is the product's load-bearing
// decision (PRD section 6) — change it only with explicit user sign-off, per
// AGENTS.md "Project-specific rules".
import type { AppData, CheckinWindow } from './types'
import { daysAgoKey, todayKey } from './dates'

const MESSAGES = [
  'That counts!',
  'Win collected',
  'Look at you go',
  'One tiny step, done',
  'Straight onto the pile',
]

export function celebrationMessage(): string {
  return MESSAGES[Math.floor(Math.random() * MESSAGES.length)]
}

export const WINDOWS: { id: CheckinWindow; label: string }[] = [
  { id: 'morning', label: 'Morning' },
  { id: 'midday', label: 'Midday' },
  { id: 'evening', label: 'Evening' },
  { id: 'anytime', label: 'Anytime' },
]

export function windowLabel(w: CheckinWindow): string {
  return WINDOWS.find((o) => o.id === w)?.label ?? 'Anytime'
}

export function defaultWindow(): CheckinWindow {
  const h = new Date().getHours()
  return h < 12 ? 'morning' : h < 17 ? 'midday' : 'evening'
}

export function inWindow(w: CheckinWindow): boolean {
  const h = new Date().getHours()
  if (w === 'morning') return h >= 5 && h < 12
  if (w === 'midday') return h >= 12 && h < 17
  if (w === 'evening') return h >= 17
  return false
}

// The greeting only ever looks at what went well. A long gap earns a warm
// welcome back, never a number.
export function greeting(data: AppData): { hello: string; sub: string } {
  const h = new Date().getHours()
  const hello = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
  const t = todayKey()
  const doneCount = data.habits.filter((hb) =>
    data.wins.some((w) => w.habitId === hb.id && w.date === t),
  ).length

  let sub: string
  if (data.habits.length > 0 && doneCount === data.habits.length) {
    sub = 'Every tiny win is in. Lovely work today.'
  } else if (doneCount > 0) {
    sub = 'A win is already in the pile. More tiles are waiting when you are.'
  } else {
    const recently = data.wins.some((w) => w.date === t || w.date === daysAgoKey(1))
    // First visit (welcome still up) never reads as a return after a gap
    sub =
      recently || !data.seenWelcome
        ? "Today's a fresh chance to collect a tiny win."
        : "Welcome back. Today's a fresh chance, and that's all that matters."
  }
  return { hello, sub }
}
