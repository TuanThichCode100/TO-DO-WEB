import { useMemo, useState } from 'react'
import useTasks from '../hooks/useTasks'

export default function CalendarView() {
  const { tasks, updateTask } = useTasks()
  const [filterDate, setFilterDate] = useState('')

  const byDate = useMemo(() => {
    if (!filterDate) return tasks.slice().sort((a, b) => (a.due || '').localeCompare(b.due || ''))
    return tasks.filter(t => t.due === filterDate)
  }, [tasks, filterDate])

  const grouped = useMemo(() => {
    const map: Record<string, number> = {}
    tasks.forEach(t => {
      const k = t.due || 'no-date'
      map[k] = (map[k] || 0) + 1
    })
    return map
  }, [tasks])

  return (
    <div style={{ padding: 16 }}>
      <h2>Calendar View</h2>
      <p>Chọn ngày để xem nhiệm vụ có deadline.</p>

      <div style={{ marginBottom: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
        <input aria-label="select-date" type="date" value={filterDate} onChange={e => setFilterDate(e.target.value)} />
        <button className="btn" onClick={() => setFilterDate('')}>Clear</button>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 12, flexWrap: 'wrap' }}>
        {Object.keys(grouped).map(k => (
          <div key={k} className="card" style={{ padding: 8 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <strong>{k === 'no-date' ? 'No date' : k}</strong>
              <span className="badge">{grouped[k]}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <ul>
          {byDate.length === 0 && <li className="muted">Không có nhiệm vụ cho ngày này.</li>}
          {byDate.map(t => {
            const daysLeft = t.due ? Math.ceil((new Date(t.due).getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : null
            const isSoon = daysLeft !== null && daysLeft <= 3 && daysLeft >= 0
            const isPast = daysLeft !== null && daysLeft < 0 && !t.done

            return (
              <li key={t.id} className="task-item" style={{ justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input type="checkbox" checked={t.done} onChange={() => updateTask(t.id, { done: !t.done })} />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <strong>{t.title}</strong>
                      {t.due && <span className="badge" style={{ background: isPast ? 'rgba(255,80,80,0.12)' : isSoon ? 'rgba(255,200,80,0.12)' : undefined }}>{t.due}</span>}
                    </div>
                    {t.description && <div className="muted" style={{ fontSize: 12 }}>{t.description}</div>}
                  </div>
                </div>
                <div className="muted" style={{ fontSize: 12 }}>{daysLeft === null ? '' : daysLeft < 0 ? `${Math.abs(daysLeft)}d overdue` : `${daysLeft}d left`}</div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
