// The app's single storage layer. All persistence goes through here;
// components never touch localStorage directly.
import type { AppData } from './types'
import { daysAgoKey } from './dates'

const STORAGE_KEY = 'habit-tracking-tracker/v1'

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as AppData
  } catch {
    // unreadable saved state: fall through to a fresh start
  }
  return seedData()
}

export function saveData(data: AppData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // storage blocked or full: the app keeps working in memory
  }
}

// A sample habit with scattered past wins so the first screen shows the app
// working. The gaps between win dates are deliberate: wins are a collection,
// never a chain.
function seedData(): AppData {
  const data: AppData = {
    habits: [
      {
        id: 'sample-stretch',
        name: 'Morning stretch',
        tinyWin: 'One big stretch counts',
        icon: 'sun',
        window: 'morning',
        createdAt: new Date().toISOString(),
      },
    ],
    wins: [2, 5, 6, 9].map((n) => ({
      habitId: 'sample-stretch',
      date: daysAgoKey(n),
      at: new Date().toISOString(),
    })),
    seenWelcome: false,
    theme: 'system',
    draft: null,
  }
  saveData(data)
  return data
}
