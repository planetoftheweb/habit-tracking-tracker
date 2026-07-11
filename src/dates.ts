export function dateKey(d: Date): string {
  // en-CA formats as YYYY-MM-DD in local time
  return d.toLocaleDateString('en-CA')
}

export function todayKey(): string {
  return dateKey(new Date())
}

export function daysAgoKey(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return dateKey(d)
}

export function friendlyDate(key: string): string {
  if (key === todayKey()) return 'Today'
  if (key === daysAgoKey(1)) return 'Yesterday'
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}
