import useTasks from '../hooks/useTasks'

function ProgressBar({ value = 0 }: { value: number }) {
  return (
    <div style={{ background: 'rgba(255,255,255,0.04)', height: 12, borderRadius: 8, overflow: 'hidden' }}>
      <div style={{ width: `${Math.min(100, Math.round(value))}%`, height: '100%', background: 'linear-gradient(90deg,#5FF281,#2BD3A2)' }} />
    </div>
  )
}

export default function AnalyticsView() {
  const { tasks } = useTasks()
  const total = tasks.length
  const done = tasks.filter(t => t.done).length
  const upcoming = tasks.filter(t => !t.done && t.due).length
  const percent = total === 0 ? 0 : (done / total) * 100

  return (
    <div style={{ padding: 16 }}>
      <h2>Analytics View</h2>
      <div style={{ display: 'flex', gap: 12, marginBottom: 12, flexWrap: 'wrap' }}>
        <div className="card" style={{ flex: '1 1 220px' }}>
          <div className="muted">Total Tasks</div>
          <h3>{total}</h3>
        </div>

        <div className="card" style={{ flex: '1 1 220px' }}>
          <div className="muted">Completed</div>
          <h3>{done}</h3>
        </div>

        <div className="card" style={{ flex: '1 1 220px' }}>
          <div className="muted">Upcoming (with due)</div>
          <h3>{upcoming}</h3>
        </div>
      </div>

      <div className="card">
        <div className="muted">Overall progress</div>
        <div style={{ width: '100%', maxWidth: 560 }}><ProgressBar value={percent} /></div>
      </div>

      <div className="card">
        <div className="muted">Completed Tasks</div>
        {done > 0 ? (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {tasks.filter(t => t.done).map(task => (
              <li key={task.id} style={{ padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <strong>{task.title}</strong>
                {task.description && <div style={{ fontSize: '0.9em', color: '#ccc' }}>{task.description}</div>}
                <div style={{ fontSize: '0.8em', color: '#888' }}>Completed at: {new Date(task.createdAt).toLocaleString()}</div>
              </li>
            ))}
          </ul>
        ) : (
          <div style={{ color: '#888' }}>No completed tasks yet.</div>
        )}
      </div>
    </div>
  )
}
