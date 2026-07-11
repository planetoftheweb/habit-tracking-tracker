export type CheckinWindow = 'morning' | 'midday' | 'evening' | 'anytime'

export type Habit = {
  id: string
  name: string
  tinyWin: string
  icon: string
  window: CheckinWindow
  createdAt: string
}

export type Win = {
  habitId: string
  date: string // YYYY-MM-DD, local time
  at: string // ISO timestamp
}

export type HabitDraft = {
  name: string
  tinyWin: string
  icon: string
  window: CheckinWindow
}

export type ThemeSetting = 'system' | 'light' | 'dark'

export type AppData = {
  habits: Habit[]
  wins: Win[]
  seenWelcome: boolean
  theme: ThemeSetting
  draft: HabitDraft | null
}

export const FREE_HABIT_LIMIT = 3
