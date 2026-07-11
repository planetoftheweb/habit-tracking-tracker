import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Check } from 'lucide-react'
import type { Habit } from '../types'
import { iconFor } from '../icons'
import { celebrationMessage, inWindow } from '../forgiveness'

const BURST_COLORS = ['var(--primary)', 'var(--secondary)', 'var(--tertiary)', 'var(--cta)']

export default function HabitTile({
  habit,
  done,
  onToggle,
}: {
  habit: Habit
  done: boolean
  onToggle: () => void
}) {
  const [burst, setBurst] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const Icon = iconFor(habit.icon)

  const click = () => {
    if (!done) {
      setBurst(celebrationMessage())
      clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setBurst(null), 1400)
    } else {
      setBurst(null)
    }
    onToggle()
  }

  return (
    <button
      type="button"
      className={'tile' + (done ? ' tile-done' : '')}
      onClick={click}
      aria-pressed={done}
    >
      <span className="tile-icon">
        <Icon size={24} strokeWidth={1.75} aria-hidden />
      </span>
      <span className="tile-name">{habit.name}</span>
      <span className="tile-win">{habit.tinyWin}</span>
      <span className="tile-status">
        {done ? (
          <>
            <Check size={16} strokeWidth={2} aria-hidden /> Done today. Tap to undo.
          </>
        ) : inWindow(habit.window) ? (
          "Now's a great time. Tap to log it"
        ) : (
          'Tap to log this win'
        )}
      </span>
      {burst && (
        <span className="burst" aria-hidden>
          {Array.from({ length: 10 }, (_, i) => (
            <i
              key={i}
              style={{ '--a': `${i * 36}deg`, background: BURST_COLORS[i % 4] } as CSSProperties}
            />
          ))}
          <span className="burst-msg">{burst}</span>
        </span>
      )}
    </button>
  )
}
