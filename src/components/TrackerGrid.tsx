import type { Tracker } from '../types'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

function todayStr(): string {
  const d = new Date()
  return (
    d.getFullYear() +
    '-' +
    String(d.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(d.getDate()).padStart(2, '0')
  )
}

function getDayDate(startDate: string, index: number): Date {
  const d = new Date(startDate + 'T00:00:00')
  d.setDate(d.getDate() + index)
  return d
}

interface Props {
  tracker: Tracker
  onToggleDay: (idx: number) => void
}

export function TrackerGrid({ tracker, onToggleDay }: Props) {
  const todayISO = todayStr()

  return (
    <div className="tracker-grid">
      {Array.from({ length: 30 }, (_, i) => {
        const checked = !!tracker.days[i]
        let dayNum: number | string = i + 1
        let monLabel = ''
        let isToday = false

        if (tracker.startDate) {
          const d = getDayDate(tracker.startDate, i)
          dayNum = d.getDate()
          monLabel = MONTHS[d.getMonth()]
          const dISO =
            d.getFullYear() +
            '-' +
            String(d.getMonth() + 1).padStart(2, '0') +
            '-' +
            String(d.getDate()).padStart(2, '0')
          isToday = dISO === todayISO
        }

        const classes = [
          'day-cell',
          checked ? 'day-checked' : '',
          isToday ? 'day-today' : '',
        ]
          .filter(Boolean)
          .join(' ')

        return (
          <label key={i} className={classes}>
            <span className="day-num">{dayNum}</span>
            <span className="day-mon">{monLabel}</span>
            <input
              type="checkbox"
              checked={checked}
              onChange={() => onToggleDay(i)}
            />
          </label>
        )
      })}
    </div>
  )
}
