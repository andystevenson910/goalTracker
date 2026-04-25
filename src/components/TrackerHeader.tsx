import type { Tracker } from '../types'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

function getDayDate(startDate: string, index: number): Date {
  const d = new Date(startDate + 'T00:00:00')
  d.setDate(d.getDate() + index)
  return d
}

interface Props {
  tracker: Tracker
  onUpdate: (updates: Partial<Tracker>) => void
}

export function TrackerHeader({ tracker, onUpdate }: Props) {
  const checkedCount = Object.values(tracker.days).filter(Boolean).length

  let dateRange = ''
  if (tracker.startDate) {
    const start = getDayDate(tracker.startDate, 0)
    const end = getDayDate(tracker.startDate, 29)
    dateRange =
      MONTHS[start.getMonth()] + ' ' + start.getDate() +
      ' – ' +
      MONTHS[end.getMonth()] + ' ' + end.getDate()
  }

  return (
    <div className="tracker-header">
      <div className="tracker-title-row">
        <input
          className="tracker-name-input"
          type="text"
          maxLength={40}
          placeholder="name this goal..."
          value={tracker.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
        />
        <span className="tracker-progress">{checkedCount}/30</span>
      </div>
      <div className="tracker-date-row">
        <span className="tracker-date-label">starts</span>
        <input
          className="tracker-date-input"
          type="date"
          value={tracker.startDate}
          onChange={(e) => onUpdate({ startDate: e.target.value })}
        />
        <span className="tracker-date-range">{dateRange}</span>
      </div>
    </div>
  )
}
