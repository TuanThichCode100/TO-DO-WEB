import React from 'react'
import type { Task } from '../types'

interface TaskItemProps {
  task: Task
  checkExpired: (t: Task) => boolean
  updateTask: (id: string, patch: Partial<Task>) => void
  deleteTask: (id: string) => void
  startEdit: (t: Task) => void
}

const TaskItem: React.FC<TaskItemProps> = React.memo(({ task, checkExpired, updateTask, deleteTask, startEdit }) => {
  const isExpired = checkExpired(task)
  const daysLeft = task.due ? Math.ceil((new Date(task.due).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : null
  const dueLabel = daysLeft === 0 ? 'Today' : daysLeft === 1 ? 'Tomorrow' : daysLeft && daysLeft > 0 ? `${daysLeft} days left` : 'Expired'

  return (
    <li className="task-item" style={{
      justifyContent: 'space-between',
      opacity: isExpired ? 0.7 : 1,
      background: isExpired ? 'rgba(255,80,80,0.03)' : undefined
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Task is auto-removed when expired or user ticks done */}
        <input
          aria-label={`mark-${task.title}`}
          type="checkbox"
          checked={task.done}
          style={{ accentColor: 'blue' }}
          onChange={e => {
            const willBeDone = e.currentTarget.checked
            if (willBeDone || isExpired) {
              // Mark done or expired, update task done status instead of deleting
              updateTask(task.id, { done: true })
            } else {
              updateTask(task.id, { done: false })
            }
          }}
        />
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <strong style={{ fontSize: 16, textDecoration: task.done ? 'line-through' : 'none' }}>{task.title}</strong>
            {task.due && (
              <span className="badge" style={{
                background: isExpired ? 'rgba(255,80,80,0.12)' :
                         daysLeft === 0 ? 'rgba(255,180,0,0.12)' :
                         daysLeft === 1 ? 'rgba(255,220,0,0.12)' : undefined,
                color: isExpired ? '#ff8080' : undefined
              }}>
                {dueLabel}
              </span>
            )}
          </div>
          {task.description && <div className="muted" style={{ fontSize: 13 }}>{task.description}</div>}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        {!isExpired && <button className="btn" onClick={() => startEdit(task)}>Edit</button>}
        <button style={{ marginLeft: 8 }} onClick={() => deleteTask(task.id)}>Delete</button>
      </div>
    </li>
  )
})

TaskItem.displayName = 'TaskItem'

export default TaskItem
