import { useState } from 'react'
import { Check, Download, Info, Plus } from 'lucide-react'
import type { AppData, Habit, ThemeSetting, Win } from '../types'
import { FREE_HABIT_LIMIT } from '../types'
import { windowLabel } from '../forgiveness'
import { iconFor } from '../icons'

const THEMES: { id: ThemeSetting; label: string }[] = [
  { id: 'system', label: 'Match my device' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
]

export default function SettingsView({
  data,
  onSetTheme,
  lastDeleted,
  onUndoDelete,
}: {
  data: AppData
  onSetTheme: (theme: ThemeSetting) => void
  lastDeleted: { habit: Habit; wins: Win[] } | null
  onUndoDelete: () => void
}) {
  const [exported, setExported] = useState(false)

  const exportData = () => {
    const blob = new Blob(
      [JSON.stringify({ habits: data.habits, wins: data.wins }, null, 2)],
      { type: 'application/json' },
    )
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'my-tiny-wins.json'
    a.click()
    URL.revokeObjectURL(url)
    setExported(true)
  }

  return (
    <section>
      <header className="view-head">
        <h1>Settings</h1>
        <p className="view-sub">Tune your habits, pick a look, and take your data anywhere.</p>
      </header>

      {lastDeleted && (
        <div className="undo-bar" role="status">
          <p>
            Removed "{lastDeleted.habit.name}" and its {lastDeleted.wins.length}{' '}
            {lastDeleted.wins.length === 1 ? 'win' : 'wins'}.
          </p>
          <button type="button" className="btn btn-secondary" onClick={onUndoDelete}>
            Bring it back
          </button>
        </div>
      )}

      <div className="settings-grid">
      <div className="card card-habits">
        <h2>Your habits</h2>
        <p className="card-sub">Rename a habit or change its check-in window anytime.</p>
        {data.habits.length === 0 ? (
          <p className="empty-hint">No habits yet. Add one and it will show up here.</p>
        ) : (
          data.habits.map((h) => {
            const Icon = iconFor(h.icon)
            return (
              <div className="habit-row" key={h.id}>
                <span className="habit-row-icon">
                  <Icon size={20} strokeWidth={1.75} aria-hidden />
                </span>
                <span>
                  <span className="habit-row-name">{h.name}</span>
                  <br />
                  <span className="habit-row-sub">
                    {h.tinyWin} · {windowLabel(h.window)} check-in
                  </span>
                </span>
                <a
                  className="btn btn-ghost"
                  href={`#/edit/${h.id}`}
                  aria-label={`Edit ${h.name}`}
                >
                  Edit
                </a>
              </div>
            )
          })
        )}
        {data.habits.length < FREE_HABIT_LIMIT ? (
          <a className="btn btn-secondary" href="#/new" style={{ marginTop: 'var(--space-3)' }}>
            <Plus size={16} strokeWidth={2} aria-hidden /> Add a habit
          </a>
        ) : (
          <p className="inline-note" style={{ marginTop: 'var(--space-3)' }}>
            <Info size={16} strokeWidth={1.75} aria-hidden />
            Free plans hold three habits, and all three slots are in use. Remove one to make
            room for a new one.
          </p>
        )}
      </div>

      <div className="card">
        <h2>Appearance</h2>
        <p className="card-sub">Follows your device by default. Pick one to override it.</p>
        <div className="pill-row" role="radiogroup" aria-label="Theme">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={data.theme === t.id}
              className="pill"
              onClick={() => onSetTheme(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>Your data</h2>
        <p className="card-sub">
          Your wins are yours. Download everything as a file whenever you like.
        </p>
        <button type="button" className="btn btn-cta" onClick={exportData}>
          <Download size={16} strokeWidth={2} aria-hidden /> Download my data
        </button>
        {exported && (
          <p
            className="inline-note inline-note-success"
            role="status"
            style={{ marginTop: 'var(--space-3)' }}
          >
            <Check size={16} strokeWidth={2} aria-hidden />
            Saved. Check your downloads folder for my-tiny-wins.json.
          </p>
        )}
      </div>
      </div>
    </section>
  )
}
