import { useEffect, useRef, useState } from 'react'
import { Check, Info, Lock } from 'lucide-react'
import type { Habit, HabitDraft } from '../types'
import { defaultWindow, WINDOWS } from '../forgiveness'
import { CELEBRATION_ICONS } from '../icons'
import TextField from '../components/TextField'
import HabitTile from '../components/HabitTile'

// Five starting points keeps this one small decision (Hick's law).
const PRESETS = [
  { id: 'stretch', label: 'Stretch', name: 'Daily stretch', tinyWin: 'One big stretch counts', icon: 'sun' },
  { id: 'read', label: 'Read', name: 'Read a little', tinyWin: 'One page counts', icon: 'star' },
  { id: 'journal', label: 'Journal', name: 'Journal', tinyWin: 'One sentence counts', icon: 'sparkles' },
  { id: 'walk', label: 'Walk', name: 'Take a walk', tinyWin: 'A lap around the block counts', icon: 'leaf' },
  { id: 'own', label: 'My own idea', name: '', tinyWin: '', icon: 'heart' },
]

type Errors = { name?: string; tinyWin?: string }

function validate(values: HabitDraft): Errors {
  const errors: Errors = {}
  if (!values.name.trim()) errors.name = 'Give your habit a name so we can cheer it on.'
  if (!values.tinyWin.trim())
    errors.tinyWin = 'Describe the smallest win that counts, like one page or one stretch.'
  return errors
}

export default function HabitFormView(props: {
  mode: 'new' | 'edit'
  habit?: Habit
  winCount?: number
  draft?: HabitDraft | null
  onSaveDraft?: (draft: HabitDraft) => void
  onCreate?: (draft: HabitDraft) => void
  onSave?: (patch: HabitDraft) => void
  onDelete?: () => void
}) {
  const { mode, habit } = props
  const [values, setValues] = useState<HabitDraft>(() => {
    if (mode === 'edit' && habit)
      return { name: habit.name, tinyWin: habit.tinyWin, icon: habit.icon, window: habit.window }
    if (props.draft) return props.draft
    const p = PRESETS[0]
    return { name: p.name, tinyWin: p.tinyWin, icon: p.icon, window: defaultWindow() }
  })
  const [preset, setPreset] = useState(() => (props.draft ? 'own' : PRESETS[0].id))
  const [errors, setErrors] = useState<Errors>({})
  const [saved, setSaved] = useState(false)
  const [armed, setArmed] = useState(false)

  const commitTimer = useRef<number | undefined>(undefined)
  const armTimer = useRef<number | undefined>(undefined)
  useEffect(
    () => () => {
      clearTimeout(commitTimer.current)
      clearTimeout(armTimer.current)
    },
    [],
  )

  // Autosave on field blur, 500ms debounce. New habits keep a draft so a
  // reload never loses typed input; edits save straight to the habit.
  const scheduleCommit = (next: HabitDraft) => {
    clearTimeout(commitTimer.current)
    commitTimer.current = window.setTimeout(() => {
      if (mode === 'edit') {
        if (next.name.trim() && next.tinyWin.trim()) {
          props.onSave?.(next)
          setSaved(true)
        }
      } else {
        props.onSaveDraft?.(next)
      }
    }, 500)
  }

  const setField = (field: keyof HabitDraft, value: string) => {
    const next = { ...values, [field]: value } as HabitDraft
    setValues(next)
    if (errors[field as keyof Errors]) {
      // clear the error the moment the input becomes valid
      setErrors((e) => ({ ...e, [field]: value.trim() ? undefined : e[field as keyof Errors] }))
    }
    return next
  }

  const blurField = (field: 'name' | 'tinyWin') => {
    setErrors((e) => ({ ...e, [field]: validate(values)[field] }))
    scheduleCommit(values)
  }

  const pick = (field: keyof HabitDraft, value: string) => {
    scheduleCommit(setField(field, value))
  }

  const pickPreset = (id: string) => {
    setPreset(id)
    const p = PRESETS.find((x) => x.id === id)!
    if (id === 'own') {
      // Clear untouched preset boilerplate so "My own idea" starts blank.
      // Anything the user actually typed no longer matches a preset, so it stays.
      const boilerplate = PRESETS.some(
        (x) => x.name === values.name && x.tinyWin === values.tinyWin,
      )
      if (boilerplate) {
        const next = { ...values, name: '', tinyWin: '' }
        setValues(next)
        scheduleCommit(next)
      }
      return
    }
    const next = { ...values, name: p.name, tinyWin: p.tinyWin, icon: p.icon }
    setValues(next)
    setErrors({})
    scheduleCommit(next)
  }

  const submit = () => {
    const errs = validate(values)
    setErrors(errs)
    if (errs.name || errs.tinyWin) {
      document.getElementById(errs.name ? 'habit-name' : 'habit-tiny-win')?.focus()
      return
    }
    props.onCreate?.(values)
  }

  const removeClick = () => {
    if (!armed) {
      setArmed(true)
      clearTimeout(armTimer.current)
      armTimer.current = window.setTimeout(() => setArmed(false), 3000)
      return
    }
    clearTimeout(armTimer.current)
    props.onDelete?.()
  }

  const winCount = props.winCount ?? 0

  return (
    <section>
      <header className="view-head">
        <h1>{mode === 'new' ? 'Your new habit' : `Edit ${habit?.name ?? 'habit'}`}</h1>
        <p className="view-sub">
          {mode === 'new'
            ? 'Pick the smallest version that counts. Small is the whole point.'
            : 'Changes save on their own as you go.'}
        </p>
      </header>

      {mode === 'new' && (
        <div className="progress">
          <div className="progress-track">
            <div className="progress-fill" style={{ width: '40%' }} />
          </div>
          <p className="progress-label">
            Step 2 of 3, make it yours. Showing up here was the first step.
          </p>
        </div>
      )}

      <div className="form-layout">
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault()
          if (mode === 'new') submit()
        }}
      >
        {mode === 'new' && (
          <fieldset className="form-group">
            <legend>Pick a starting point</legend>
            <div className="pill-row" role="radiogroup" aria-label="Starting point">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={preset === p.id}
                  className="pill"
                  onClick={() => pickPreset(p.id)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <div className="form-group">
          <p className="group-label">Name it</p>
          <TextField
            id="habit-name"
            label="Habit name"
            value={values.name}
            error={errors.name}
            onChange={(v) => {
              setField('name', v)
              if (preset !== 'own') setPreset('own')
            }}
            onBlur={() => blurField('name')}
          />
          <TextField
            id="habit-tiny-win"
            label="Your tiny win"
            value={values.tinyWin}
            error={errors.tinyWin}
            onChange={(v) => {
              setField('tinyWin', v)
              if (preset !== 'own') setPreset('own')
            }}
            onBlur={() => blurField('tinyWin')}
          />
        </div>

        <fieldset className="form-group">
          <legend>Pick a celebration icon</legend>
          <div className="icon-grid" role="radiogroup" aria-label="Celebration icon">
            {CELEBRATION_ICONS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={values.icon === id}
                className="icon-choice tip"
                data-tip={label}
                aria-label={label}
                onClick={() => pick('icon', id)}
              >
                <Icon size={24} strokeWidth={1.75} aria-hidden />
              </button>
            ))}
          </div>
          <p className="paid-note">
            <Lock size={14} strokeWidth={1.75} aria-hidden />
            The starter set is free. Custom icons come with a paid membership, coming soon.
          </p>
        </fieldset>

        <fieldset className="form-group">
          <legend>Daily check-in window</legend>
          <div className="pill-row" role="radiogroup" aria-label="Check-in window">
            {WINDOWS.map((w) => (
              <button
                key={w.id}
                type="button"
                role="radio"
                aria-checked={values.window === w.id}
                className="pill"
                onClick={() => pick('window', w.id)}
              >
                {w.label}
              </button>
            ))}
          </div>
          <p className="paid-note">
            <Info size={14} strokeWidth={1.75} aria-hidden />
            Your Today screen gives this time a gentle nudge. Nothing bad happens outside it.
          </p>
        </fieldset>

        {mode === 'new' ? (
          <div className="pill-row">
            <button type="submit" className="btn btn-cta">
              Add this habit
            </button>
            <a className="btn btn-ghost" href="#/today">
              Back to Today
            </a>
          </div>
        ) : (
          <>
            <p className="save-note" role="status">
              {saved && (
                <>
                  <Check size={16} strokeWidth={2} aria-hidden /> Changes saved.
                </>
              )}
            </p>
            <div className="pill-row" style={{ marginTop: 'var(--space-4)' }}>
              <button type="button" className="btn btn-danger" onClick={removeClick}>
                {armed
                  ? `Remove "${habit?.name}" and its ${winCount} ${winCount === 1 ? 'win' : 'wins'}? Tap again`
                  : 'Remove this habit'}
              </button>
              <a className="btn btn-ghost" href="#/settings">
                Back to Settings
              </a>
            </div>
          </>
        )}
      </form>
      <aside className="form-preview" aria-label="Live preview">
        <p className="group-label">Preview</p>
        <p className="card-sub">This is your tile. Give it a practice tap.</p>
        <HabitTile
          habit={{
            id: 'preview',
            name: values.name.trim() || 'Your habit',
            tinyWin: values.tinyWin.trim() || 'Your tiny win',
            icon: values.icon,
            window: values.window,
            createdAt: '',
          }}
          done={false}
          onToggle={() => {}}
        />
      </aside>
      </div>
    </section>
  )
}
