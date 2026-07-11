import { CircleAlert } from 'lucide-react'

export default function TextField({
  id,
  label,
  value,
  error,
  onChange,
  onBlur,
}: {
  id: string
  label: string
  value: string
  error?: string
  onChange: (value: string) => void
  onBlur: () => void
}) {
  return (
    <div className={'field' + (error ? ' field-error' : '')}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        onKeyDown={(e) => {
          // Esc peels one layer: blur the field, nothing more
          if (e.key === 'Escape') {
            e.stopPropagation()
            e.currentTarget.blur()
          }
        }}
      />
      {error && (
        <p className="field-msg" id={`${id}-error`}>
          <CircleAlert size={14} strokeWidth={2} aria-hidden />
          {error}
        </p>
      )}
    </div>
  )
}
