export type Task = {
  id: string
  title: string
  description?: string
  due?: string // ISO date string (YYYY-MM-DD)
  done: boolean
  createdAt: string
}
