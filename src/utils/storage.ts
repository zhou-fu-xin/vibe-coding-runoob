import type { Task } from '../types/task'

const STORAGE_KEY = 'vibe-coding-runoob-tasks'

export function saveTasks(tasks: Task[]) {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch (error) {
    console.error('Failed to save tasks:', error)
  }
}

export function loadTasks(): Task[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const storedTasks = window.localStorage.getItem(STORAGE_KEY)

    if (!storedTasks) {
      return []
    }

    return JSON.parse(storedTasks) as Task[]
  } catch (error) {
    console.error('Failed to load tasks:', error)
    return []
  }
}

export { STORAGE_KEY }
