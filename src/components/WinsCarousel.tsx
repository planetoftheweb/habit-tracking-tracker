import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Habit, Win } from '../types'
import { friendlyDate } from '../dates'
import { iconFor } from '../icons'

export default function WinsCarousel({
  wins,
  habits,
  label,
}: {
  wins: Win[]
  habits: Map<string, Habit>
  label: string
}) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [overflows, setOverflows] = useState(false)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const check = () => setOverflows(el.scrollWidth > el.clientWidth + 4)
    check()
    const ro = new ResizeObserver(check)
    ro.observe(el)
    return () => ro.disconnect()
  }, [wins.length])

  const nudge = (dir: number) =>
    trackRef.current?.scrollBy({ left: dir * 648, behavior: 'smooth' })

  const sorted = [...wins].sort((a, b) =>
    a.date === b.date ? (a.at < b.at ? 1 : -1) : a.date < b.date ? 1 : -1,
  )

  return (
    <div className="carousel">
      <ul className="carousel-track" ref={trackRef} tabIndex={0} aria-label={label}>
        {sorted.map((w) => {
          const h = habits.get(w.habitId)
          const Icon = iconFor(h?.icon ?? 'sparkles')
          return (
            <li className="win-card" key={w.habitId + w.date + w.at}>
              <Icon size={20} strokeWidth={1.75} aria-hidden />
              <span className="win-card-date">{friendlyDate(w.date)}</span>
              <span className="win-card-title">{h?.name ?? 'A past habit'}</span>
              <span className="win-card-sub">{h?.tinyWin ?? 'A tiny win, still yours'}</span>
            </li>
          )
        })}
      </ul>
      {overflows && (
        <div className="carousel-arrows">
          <button
            type="button"
            className="carousel-arrow tip"
            data-tip="Scroll to newer wins"
            aria-label="Scroll to newer wins"
            onClick={() => nudge(-1)}
          >
            <ChevronLeft size={20} strokeWidth={1.75} aria-hidden />
          </button>
          <button
            type="button"
            className="carousel-arrow tip"
            data-tip="Scroll to earlier wins"
            aria-label="Scroll to earlier wins"
            onClick={() => nudge(1)}
          >
            <ChevronRight size={20} strokeWidth={1.75} aria-hidden />
          </button>
        </div>
      )}
    </div>
  )
}
