import { useEffect, useState, useMemo } from 'react'
import type { Task } from '../types'

const API_BASE = 'http://localhost:4000'

function uid() {
  return Math.random().toString(36).slice(2, 9)
}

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
      if (res.ok) {
        const data = await res.json()
        setAllTasks(data)
      }
    } catch (err) {
      console.error('Failed to load tasks', err)
    } finally {
      setLoading(false)
    }
  }

  function loadMore() {
    // No pagination
  }

  function createTask(data: Partial<Task>) {
    const t: Task = {
      id: uid(),
      title: data.title || 'Untitled',
      description: data.description || '',
      due: data.due,
      done: false,
      createdAt: new Date().toISOString(),
    }
    setAllTasks(prev => [t, ...prev])
    fetch(`${API_BASE}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(t)
    })
      .then(res => res.json())
      .then(serverTask => {
        if (serverTask.id !== t.id) {
          setAllTasks(prev => prev.map(task => task.id === t.id ? serverTask : task))
        }
      })
      .catch(err => {
        setAllTasks(prev => prev.filter(task => task.id !== t.id))
        console.error('Failed to create task', err)
      })
    return t
  }

  function updateTask(id: string, patch: Partial<Task>) {
    setAllTasks(prev => prev.map(t => (t.id === id ? { ...t, ...patch } : t)))
    fetch(`${API_BASE}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch)
    })
      .then(res => res.json())
      .then(updated => {
        setAllTasks(prev => prev.map(t => t.id === id ? updated : t))
      })
      .catch(err => {
        // revert
        setAllTasks(prev => prev.map(t => (t.id === id ? { ...t, ...Object.fromEntries(Object.entries(patch).map(([k]) => [k, t[k as keyof Task]])) } : t)))
        console.error('Failed to update task', err)
      })
  }

  function deleteTask(id: string) {
    setAllTasks(prev => prev.filter(t => t.id !== id))
    fetch(`${API_BASE}/tasks/${id}`, {
      method: 'DELETE'
    })
      .catch(err => {
        // revert
        // but since deleted, can't revert easily, perhaps refetch
        fetch(`${API_BASE}/tasks`)
          .then(res => res.json())
          .then(data => setAllTasks(data.tasks || data))
          .catch(() => {})
        console.error('Failed to delete task', err)
      })
  }

  function checkExpired(t: Task) {
    if (!t.due) return false
    const now = new Date()
    now.setHours(23, 59, 59, 999) // end of today
    return new Date(t.due) < now
  }

  // Memoized filtered tasks
  const tasks = useMemo(() => {
    let filtered = allTasks.filter(t => !checkExpired(t) || t.done)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(t =>
        t.title.toLowerCase().includes(query) ||
        (t.description || '').toLowerCase().includes(query)
      )
    }
    return filtered
  }, [allTasks, searchQuery, checkExpired])

  function clearAll() {
    setAllTasks([])
    // To clear all, perhaps not implement, or add endpoint
  }

  return { tasks, createTask, updateTask, deleteTask, clearAll, checkExpired, loadMore, loading, hasMore, setSearchQuery }
}
