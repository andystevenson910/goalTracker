import type { AppData, Tracker } from './types'

const STORE_KEY = 'multi-goal-tracker-v3'

export function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

export function todayStr(): string {
  const d = new Date()
  return (
    d.getFullYear() +
    '-' +
    String(d.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(d.getDate()).padStart(2, '0')
  )
}

export function defaultData(): AppData {
  const id = uid()
  return { activeId: id, trackers: [{ id, name: '', startDate: todayStr(), days: {} }] }
}

export function loadData(): AppData {
  try {
    const saved = localStorage.getItem(STORE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved) as AppData
      if (!parsed.activeId) parsed.activeId = parsed.trackers[0]?.id ?? uid()
      return parsed
    }
  } catch { /* ignore */ }
  return defaultData()
}

export function saveData(data: AppData): void {
  localStorage.setItem(STORE_KEY, JSON.stringify(data))
}

export function exportTracker(tracker: Tracker): void {
  const days: Record<string, boolean> = {}
  for (let i = 0; i < 30; i++) days['day_' + (i + 1)] = !!tracker.days[i]
  const out = { name: tracker.name, startDate: tracker.startDate, days }
  const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = (tracker.name || 'tracker').replace(/\s+/g, '-').toLowerCase() + '.json'
  a.click()
}

export function importTrackerFromJSON(json: unknown): Partial<Pick<Tracker, 'name' | 'startDate' | 'days'>> {
  const obj = json as Record<string, unknown>
  const result: Partial<Pick<Tracker, 'name' | 'startDate' | 'days'>> = {}
  if (typeof obj.name === 'string') result.name = obj.name
  if (typeof obj.startDate === 'string') result.startDate = obj.startDate
  const src = (obj.days ?? obj) as Record<string, unknown>
  const days: Record<number, boolean> = {}
  for (let i = 0; i < 30; i++) {
    const val = src['day_' + (i + 1)]
    if (val !== undefined) days[i] = !!val
  }
  result.days = days
  return result
}
