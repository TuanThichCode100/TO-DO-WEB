import { useState, useEffect } from 'react'
import useTasks from '../hooks/useTasks'
import type { Task } from '../types'
import TaskItem from '../components/TaskItem'

export default function ListView() {
  const { tasks, createTask, updateTask, deleteTask, clearAll, checkExpired, loadMore, loading, hasMore, setSearchQuery } = useTasks()
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [due, setDue] = useState('')
  // Removed unused state declaration
  const [editing, setEditing] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(query)
    }, 300)
    return () => clearTimeout(timer)
  }, [query, setSearchQuery])

  function onAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    createTask({ title: title.trim(), description: desc.trim(), due: due || undefined })
    setTitle('')
    setDesc('')
    setDue('')
  }

  function startEdit(t: Task) {
    setEditing(t.id)
    setTitle(t.title)
    setDesc(t.description || '')
    setDue(t.due || '')
  }

  function saveEdit() {
    if (!editing) return
    updateTask(editing, { title: title.trim(), description: desc.trim(), due: due || undefined })
    setEditing(null)
    setTitle('')
    setDesc('')
    setDue('')
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>List View</h2>

  <div className="card" style={{ marginBottom: 12 }}>
        <form onSubmit={e => (editing ? (e.preventDefault(), saveEdit()) : onAdd(e))} className="task-form">
          <div className="form-row">
            <label className="form-label">Title <span className="required">*</span></label>
            <input className="input-title" value={title} onChange={e => setTitle(e.target.value)} placeholder="What do you need to do?" required />
            <div className="field-help muted">Short, descriptive title (required)</div>
          </div>

          <div className="form-row">
            <label className="form-label">Description</label>
            <textarea className="input-desc" value={desc} onChange={e => setDesc(e.target.value)} placeholder="Optional details, steps, links..."></textarea>
          </div>

          <div className="form-row-inline">
            <div>
              <label className="form-label">Due</label>
              <input className="input-due" type="date" value={due} onChange={e => setDue(e.target.value)} />
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
              <button className="btn" type="submit">{editing ? 'Save' : 'Add'}</button>
              {editing ? <button type="button" onClick={() => { setEditing(null); setTitle(''); setDesc(''); setDue('') }}>Cancel</button> : <button type="button" onClick={() => clearAll()}>Clear</button>}
            </div>
          </div>
        </form>
      </div>
      <div style={{ margin: '12px 0', display: 'flex', gap: 8, alignItems: 'center' }}>
        <input className="search-input" placeholder="Search tasks..." value={query} onChange={e => setQuery(e.target.value)} />
        <div className="muted">{tasks.length} tasks</div>
      </div>

      <div className="card">
        <ul>
          {tasks.length === 0 && <li className="muted">Không có nhiệm vụ. Thêm nhiệm vụ để bắt đầu.</li>}
          {tasks.map((t: Task) => (
            <TaskItem
              key={t.id}
              task={t}
              checkExpired={checkExpired}
              updateTask={updateTask}
              deleteTask={deleteTask}
              startEdit={startEdit}
            />
          ))}
          {hasMore && (
            <li style={{ textAlign: 'center', padding: 16 }}>
              <button className="btn" onClick={loadMore} disabled={loading}>
                {loading ? 'Loading...' : 'Load More'}
              </button>
            </li>
          )}
        </ul>
      </div>
  {/* history removed - tasks are persisted in localStorage and deleted when user checks them */} 
    </div>
  )
}
