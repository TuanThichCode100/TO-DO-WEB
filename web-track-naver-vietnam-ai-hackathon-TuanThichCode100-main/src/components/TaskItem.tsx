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

  const blueColor = 'rgba(74, 255, 92, 1)'
  const darkTickColor = '#130036ff'

  return (
    <li className="task-item" style={{
      justifyContent: 'space-between',
      opacity: isExpired ? 0.7 : 1,
      background: isExpired ? 'rgba(255,80,80,0.03)' : undefined,
      position: 'relative',
      paddingRight: 24,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <label style={{ position: 'relative', display: 'inline-block', width: 18, height: 18, cursor: 'pointer', flexShrink: 0 }}>
          <input
            aria-label={`mark-${task.title}`}
            type="checkbox"
            checked={task.done}
            style={{
              width: 18,
              height: 18,
              cursor: 'pointer',
              borderRadius: 4,
              border: '1px solid #ccc',
              backgroundColor: task.done ? blueColor : undefined,
              WebkitAppearance: 'none',
              MozAppearance: 'none',
              appearance: 'none',
              margin: 0,
              padding: 0,
              position: 'relative',
              zIndex: 1,
            }}
            onChange={e => {
              const willBeDone = e.currentTarget.checked
              if (willBeDone || isExpired) {
                updateTask(task.id, { done: true })
              } else {
                updateTask(task.id, { done: false })
              }
            }}
          />
          {task.done && (
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              style={{
                position: 'absolute',
                left: 1,
                top: 1,
                fill: darkTickColor,
                pointerEvents: 'none',
                zIndex: 2,
              }}
            >
              <path d="M20.285 6.709a1 1 0 0 0-1.414-1.418l-9.193 9.2-4.193-4.2a1 1 0 0 0-1.414 1.414l4.9 4.9a1 1 0 0 0 1.414 0l9.9-9.9z" />
            </svg>
          )}
        </label>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <strong style={{
              fontSize: 16,
              color: task.done ? blueColor : undefined,
              textDecoration: 'none',
              opacity: 1,
              userSelect: 'text',
            }}>{task.title}</strong>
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
