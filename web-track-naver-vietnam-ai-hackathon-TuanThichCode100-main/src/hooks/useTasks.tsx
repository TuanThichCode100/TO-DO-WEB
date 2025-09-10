import { useEffect, useState, useMemo } from 'react'
import type { Task } from '../types'

const API_BASE = 'http://localhost:4000'

export default function useTasks() {
  const [allTasks, setAllTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(false)
  const [hasMore] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchTasks()
  }, [])

  async function fetchTasks() {
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/tasks`)
      if (!res.ok) throw new Error('Failed to fetch tasks')
      const data = await res.json()
      setAllTasks(data.tasks || data) // đề phòng BE trả về khác format
    } catch (err) {
      console.error('Failed to load tasks', err)
    } finally {
      setLoading(false)
    }
  }

  async function createTask(data: Partial<Task>) {
    try {
      const res = await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: data.title || 'Untitled',
          description: data.description || '',
          due: data.due,
        }),
      })
      if (!res.ok) throw new Error('Failed to create task')
      const serverTask: Task = await res.json()
      setAllTasks(prev => [serverTask, ...prev])
      return serverTask
    } catch (err) {
      console.error('Failed to create task', err)
      return null
    }
  }

  async function updateTask(id: string, patch: Partial<Task>) {
  // Cập nhật ngay trên UI trước (optimistic update)
    setAllTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, ...patch } : t))
    )

    try {
      const res = await fetch(`${API_BASE}/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      })
      if (!res.ok) throw new Error('Failed to update task')
      const updated: Task = await res.json()

      // Đồng bộ lại với server response (merge, tránh mất title/desc)
      setAllTasks(prev =>
        prev.map(t =>
          t.id === id ? { ...t, ...updated } : t
        )
      )
      return updated
    } catch (err) {
      console.error('Failed to update task', err)
      // Nếu fail → reload lại dữ liệu từ BE để không bị lệch
      fetchTasks()
      return null
    }
  }

  async function deleteTask(id: string) {
    const oldTasks = [...allTasks]
    setAllTasks(prev => prev.filter(t => t.id !== id))

    try {
      const res = await fetch(`${API_BASE}/tasks/${id}`, {
        method: 'DELETE',
      })
      if (!res.ok) throw new Error('Failed to delete task')
    } catch (err) {
      console.error('Failed to delete task', err)
      setAllTasks(oldTasks) // revert lại nếu xóa fail
    }
  }

  function checkExpired(t: Task) {
    if (!t.due) return false
    const now = new Date()
    now.setHours(23, 59, 59, 999) // end of today
    return new Date(t.due) < now
  }

  const tasks = useMemo(() => {
    let filtered = [...allTasks]
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        t =>
          t.title.toLowerCase().includes(query) ||
          (t.description || '').toLowerCase().includes(query)
      )
    }

    filtered.sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1
      return (
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    })

    return filtered
  }, [allTasks, searchQuery])

  function clearAll() {
    setAllTasks([])
    // Có thể gọi thêm API clear-all nếu BE hỗ trợ
  }

  return {
    tasks,
    createTask,
    updateTask,
    deleteTask,
    clearAll,
    checkExpired,
    loadMore: () => {},
    loading,
    hasMore,
    setSearchQuery,
  }
}
