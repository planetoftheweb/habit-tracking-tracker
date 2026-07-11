import type { AppData, Win } from '../types'
import { iconFor } from '../icons'
import WinCount from '../components/WinCount'
import WinsCarousel from '../components/WinsCarousel'

export default function WinsView({ data }: { data: AppData }) {
  const habitsById = new Map(data.habits.map((h) => [h.id, h]))
  const byHabit = new Map<string, Win[]>()
  for (const w of data.wins) {
    const list = byHabit.get(w.habitId) ?? []
    list.push(w)
    byHabit.set(w.habitId, list)
  }

  return (
    <section>
      <header className="view-head">
        <h1>Your wins</h1>
        <p className="view-sub">
          Every tiny win you've collected, all in one place. This pile only grows.
        </p>
        <WinCount count={data.wins.length} />
      </header>
      {data.wins.length === 0 ? (
        <>
          <p className="empty-hint">Your wins will land here, one card at a time.</p>
          <a className="btn btn-cta" href="#/today">
            Log a win on Today
          </a>
        </>
      ) : (
        data.habits
          .filter((h) => byHabit.has(h.id))
          .map((h) => {
            const Icon = iconFor(h.icon)
            return (
              <div className="win-group" key={h.id}>
                <h3>
                  <Icon size={20} strokeWidth={1.75} aria-hidden />
                  {h.name}
                </h3>
                <WinsCarousel
                  wins={byHabit.get(h.id)!}
                  habits={habitsById}
                  label={`Wins for ${h.name}`}
                />
              </div>
            )
          })
      )}
    </section>
  )
}
