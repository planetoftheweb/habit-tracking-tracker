import { Info, Sparkles } from 'lucide-react'

export default function WinCount({ count }: { count: number }) {
  return (
    <p className="win-count">
      <Sparkles size={16} strokeWidth={1.75} aria-hidden />
      <span>
        {count === 0
          ? 'Your first win is one tap away'
          : `${count} tiny ${count === 1 ? 'win' : 'wins'} collected`}
      </span>
      <button
        type="button"
        className="info-btn tip"
        data-tip="Every win you log lands here and stays. Missed days never take anything away."
        aria-label="About your win count"
      >
        <Info size={14} strokeWidth={2} aria-hidden />
      </button>
    </p>
  )
}
