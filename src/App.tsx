import { useEffect, useState } from 'react'
import type { AppData, Habit, HabitDraft, ThemeSetting, Win } from './types'
import { FREE_HABIT_LIMIT } from './types'
import { loadData, saveData } from './storage'
import { todayKey } from './dates'
import TabBar from './components/TabBar'
import WelcomeOverlay from './components/WelcomeOverlay'
import TodayView from './views/TodayView'
import WinsView from './views/WinsView'
import SettingsView from './views/SettingsView'
import HabitFormView from './views/HabitFormView'

function useHashRoute(): string {
  const [hash, setHash] = useState(() => location.hash || '#/today')
  useEffect(() => {
    if (!location.hash) history.replaceState(null, '', '#/today')
    const onChange = () => setHash(location.hash || '#/today')
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

function navigate(hash: string) {
  location.hash = hash
}

const TITLES: Record<string, string> = {
  today: 'Today',
  wins: 'Your wins',
  settings: 'Settings',
  new: 'New habit',
  edit: 'Edit habit',
}

export default function App() {
  const [data, setData] = useState<AppData>(loadData)
  const [announcement, setAnnouncement] = useState('')
  const [lastDeleted, setLastDeleted] = useState<{ habit: Habit; wins: Win[] } | null>(null)
  const route = useHashRoute()

  const update = (fn: (d: AppData) => AppData) =>
    setData((d) => {
      const next = fn(d)
      saveData(next)
      return next
    })

  // Resolve the theme setting to a concrete data-theme attribute
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = data.theme === 'dark' || (data.theme === 'system' && mq.matches)
      document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    }
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [data.theme])

  useEffect(() => {
    const view = route.split('/')[1] ?? 'today'
    document.title = `${TITLES[view] ?? 'Today'} · Habit Tracking Tracker`
  }, [route])

  const toggleWin = (habit: Habit) => {
    const t = todayKey()
    const done = data.wins.some((w) => w.habitId === habit.id && w.date === t)
    update((d) => ({
      ...d,
      // Logging a first win means the welcome coaching did its job
      seenWelcome: done ? d.seenWelcome : true,
      wins: done
        ? d.wins.filter((w) => !(w.habitId === habit.id && w.date === t))
        : [...d.wins, { habitId: habit.id, date: t, at: new Date().toISOString() }],
    }))
    setAnnouncement(done ? `Win removed for ${habit.name}` : `Win logged for ${habit.name}`)
  }

  const createHabit = (draft: HabitDraft) => {
    update((d) => ({
      ...d,
      draft: null,
      habits: [
        ...d.habits,
        { ...draft, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
      ],
    }))
    setAnnouncement(`Habit added: ${draft.name}`)
    navigate('#/today')
  }

  const saveHabit = (id: string, patch: HabitDraft) => {
    update((d) => ({
      ...d,
      habits: d.habits.map((h) => (h.id === id ? { ...h, ...patch } : h)),
    }))
  }

  const deleteHabit = (habit: Habit) => {
    setLastDeleted({ habit, wins: data.wins.filter((w) => w.habitId === habit.id) })
    update((d) => ({
      ...d,
      habits: d.habits.filter((h) => h.id !== habit.id),
      wins: d.wins.filter((w) => w.habitId !== habit.id),
    }))
    navigate('#/settings')
  }

  const undoDelete = () => {
    const stash = lastDeleted
    if (!stash) return
    setLastDeleted(null)
    update((d) => ({
      ...d,
      habits: [...d.habits, stash.habit],
      wins: [...d.wins, ...stash.wins],
    }))
    setAnnouncement(`Brought back ${stash.habit.name}`)
  }

  const view = (() => {
    if (route.startsWith('#/wins')) return <WinsView data={data} />
    if (route.startsWith('#/settings'))
      return (
        <SettingsView
          data={data}
          onSetTheme={(theme: ThemeSetting) => update((d) => ({ ...d, theme }))}
          lastDeleted={lastDeleted}
          onUndoDelete={undoDelete}
        />
      )
    if (route.startsWith('#/new')) {
      if (data.habits.length >= FREE_HABIT_LIMIT)
        return (
          <SettingsView
            data={data}
            onSetTheme={(theme: ThemeSetting) => update((d) => ({ ...d, theme }))}
            lastDeleted={lastDeleted}
            onUndoDelete={undoDelete}
          />
        )
      return (
        <HabitFormView
          mode="new"
          draft={data.draft}
          onSaveDraft={(draft) => update((d) => ({ ...d, draft }))}
          onCreate={createHabit}
        />
      )
    }
    if (route.startsWith('#/edit/')) {
      const id = route.slice('#/edit/'.length)
      const habit = data.habits.find((h) => h.id === id)
      if (habit)
        return (
          <HabitFormView
            key={habit.id}
            mode="edit"
            habit={habit}
            winCount={data.wins.filter((w) => w.habitId === habit.id).length}
            onSave={(patch) => saveHabit(habit.id, patch)}
            onDelete={() => deleteHabit(habit)}
          />
        )
    }
    return <TodayView data={data} onToggleWin={toggleWin} />
  })()

  return (
    <div className="app">
      <TabBar route={route} />
      <main className="app-main">{view}</main>
      {!data.seenWelcome && (
        <WelcomeOverlay onDismiss={() => update((d) => ({ ...d, seenWelcome: true }))} />
      )}
      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  )
}
