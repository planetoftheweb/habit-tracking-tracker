import { Info, Plus } from 'lucide-react'
import type { AppData, Habit } from '../types'
import { FREE_HABIT_LIMIT } from '../types'
import { todayKey } from '../dates'
import { greeting } from '../forgiveness'
import HabitTile from '../components/HabitTile'
import WinCount from '../components/WinCount'
import WinsCarousel from '../components/WinsCarousel'

export default function TodayView({
  data,
  onToggleWin,
}: {
  data: AppData
  onToggleWin: (habit: Habit) => void
}) {
  const t = todayKey()
  const doneToday = new Set(
    data.wins.filter((w) => w.date === t).map((w) => w.habitId),
  )
  const { hello, sub } = greeting(data)
  const atLimit = data.habits.length >= FREE_HABIT_LIMIT
  const habitsById = new Map(data.habits.map((h) => [h.id, h]))
  const recent = [...data.wins]
    .sort((a, b) => (a.date === b.date ? (a.at < b.at ? 1 : -1) : a.date < b.date ? 1 : -1))
    .slice(0, 12)

  return (
    <div className="today-layout">
      <section>
        <header className="view-head">
          <h1>{hello}</h1>
          <p className="view-sub">{sub}</p>
          <WinCount count={data.wins.length} />
        </header>
        <div className="tile-grid">
          {data.habits.map((h) => (
            <HabitTile
              key={h.id}
              habit={h}
              done={doneToday.has(h.id)}
              onToggle={() => onToggleWin(h)}
            />
          ))}
          {!atLimit && (
            <a className="tile tile-add" href="#/new">
              <span className="tile-add-icon">
                <Plus size={24} strokeWidth={2} aria-hidden />
              </span>
              <span className="tile-name">Add a habit</span>
              <span className="tile-win">
                {FREE_HABIT_LIMIT - data.habits.length} of {FREE_HABIT_LIMIT} slots open
              </span>
            </a>
          )}
        </div>
        {atLimit && (
          <p className="limit-note">
            <Info size={16} strokeWidth={1.75} aria-hidden />
            Your three habit slots are full. Free plans hold three habits, so remove one in
            Settings if you'd like room for a new one.
          </p>
        )}
      </section>
      <aside className="today-aside" aria-label="Recent wins">
        <h2>Recent wins</h2>
        <p className="view-sub" style={{ marginBottom: 'var(--space-3)' }}>
          Your latest additions to the pile.
        </p>
        {recent.length === 0 ? (
          <p className="empty-hint">Wins you log will show up here.</p>
        ) : (
          <WinsCarousel wins={recent} habits={habitsById} label="Recent wins" />
        )}
        <a className="btn btn-ghost" href="#/wins">
          See all wins
        </a>
      </aside>
    </div>
  )
}
