import { useEffect } from 'react'
import { X } from 'lucide-react'

export default function WelcomeOverlay({ onDismiss }: { onDismiss: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onDismiss])

  return (
    <aside className="welcome" aria-label="Welcome">
      <div>
        <p>
          Tiny wins beat big streaks. We set up a sample habit with a few practice wins, tap
          its tile to log a real one.
        </p>
        <button
          type="button"
          className="btn btn-secondary"
          style={{ marginTop: 'var(--space-3)' }}
          onClick={onDismiss}
        >
          Got it
        </button>
      </div>
      <button
        type="button"
        className="welcome-close tip"
        data-tip="Dismiss this welcome"
        aria-label="Dismiss welcome"
        onClick={onDismiss}
      >
        <X size={20} strokeWidth={1.75} aria-hidden />
      </button>
    </aside>
  )
}
