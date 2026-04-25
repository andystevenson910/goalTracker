export interface Tracker {
  id: string
  name: string
  startDate: string
  days: Record<number, boolean>
}

export interface AppData {
  activeId: string
  trackers: Tracker[]
}
