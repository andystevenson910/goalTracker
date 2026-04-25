import { useEffect, useRef, useState } from 'react'
import type { AppData, Tracker } from './types'
import {
  defaultData,
  exportTracker,
  importTrackerFromJSON,
  loadData,
  saveData,
  todayStr,
  uid,
} from './storage'
import { TrackerHeader } from './components/TrackerHeader'
import { TrackerGrid } from './components/TrackerGrid'

export default function App() {
  const [data, setData] = useState<AppData>(() => loadData())
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    saveData(data)
  }, [data])

  const active = data.trackers.find((t) => t.id === data.activeId) ?? data.trackers[0]

  function addTracker() {
    const t: Tracker = { id: uid(), name: '', startDate: todayStr(), days: {} }
    setData((d) => ({ ...d, trackers: [...d.trackers, t], activeId: t.id }))
  }

  function deleteTracker() {
    if (data.trackers.length === 1) {
      alert("Can't delete the last tracker.")
      return
    }
    if (!confirm(`Delete "${active.name || 'untitled'}"?`)) return
    const remaining = data.trackers.filter((t) => t.id !== active.id)
    setData({ trackers: remaining, activeId: remaining[0].id })
  }

  function updateActive(updates: Partial<Tracker>) {
    setData((d) => ({
      ...d,
      trackers: d.trackers.map((t) => (t.id === active.id ? { ...t, ...updates } : t)),
    }))
  }

  function toggleDay(idx: number) {
    updateActive({ days: { ...active.days, [idx]: !active.days[idx] } })
  }

  function handleImport() {
    fileInputRef.current?.click()
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const json = JSON.parse(ev.target!.result as string)
        updateActive(importTrackerFromJSON(json))
      } catch {
        alert('Invalid JSON file')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  function handleReset() {
    if (confirm('Reset all data? This cannot be undone.')) setData(defaultData())
  }

  return (
    <>
      <div className="toolbar">
        <h1>Goal Tracker</h1>
        <div className="tab-bar">
          {data.trackers.map((t) => (
            <button
              key={t.id}
              className={'btn tab-btn' + (t.id === data.activeId ? ' tab-btn-active' : '')}
              onClick={() => setData((d) => ({ ...d, activeId: t.id }))}
            >
              {t.name || 'untitled'}
            </button>
          ))}
        </div>
        <button className="btn btn-primary" onClick={addTracker}>+ New</button>
        <div className="spacer" />
        <button className="btn" onClick={() => exportTracker(active)}>Export</button>
        <button className="btn" onClick={handleImport}>Import</button>
        <button className="btn btn-danger" onClick={deleteTracker}>Delete</button>
        <button className="btn btn-subtle" onClick={handleReset}>Reset</button>
      </div>

      <div className="board">
        <div className="tracker-panel">
          <TrackerHeader tracker={active} onUpdate={updateActive} />
          <TrackerGrid tracker={active} onToggleDay={toggleDay} />
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
    </>
  )
}
