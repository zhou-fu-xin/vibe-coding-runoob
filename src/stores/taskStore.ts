import { reactive, watch } from 'vue'
import type { Task, TaskStatus } from '../types/task'
import { loadTasks, saveTasks } from '../utils/storage'

const tasks = reactive<Task[]>([])

function createSampleTasks(): Task[] {
  return [
    {
      id: 'sample-1',
      title: '设计任务看板布局',
      description: '完成首页任务列表和卡片样式规划。',
      status: 'in-progress',
      priority: 'high',
      dueDate: '2026-07-25',
      createdAt: '2026-07-22',
    },
    {
      id: 'sample-2',
      title: '整理项目需求文档',
      description: '梳理 MVP 功能和后续开发计划。',
      status: 'todo',
      priority: 'medium',
      dueDate: '2026-07-27',
      createdAt: '2026-07-22',
    },
    {
      id: 'sample-3',
      title: '完成第一次交付验收',
      description: '确认 UI 设计与基础交互可用。',
      status: 'done',
      priority: 'low',
      dueDate: '2026-07-20',
      createdAt: '2026-07-18',
    },
  ]
}

function initializeTasks() {
  const storedTasks = loadTasks()

  if (storedTasks.length > 0) {
    tasks.splice(0, tasks.length, ...storedTasks)
    return
  }

  const sampleTasks = createSampleTasks()
  tasks.splice(0, tasks.length, ...sampleTasks)
  saveTasks(tasks)
}

initializeTasks()

watch(
  tasks,
  () => {
    saveTasks(tasks)
  },
  { deep: true },
)

export function addTask(task: Task) {
  tasks.unshift(task)
}

export function updateTask(id: string, updates: Partial<Task>) {
  const target = tasks.find((task) => task.id === id)

  if (target) {
    Object.assign(target, updates)
  }
}

export function deleteTask(id: string) {
  const index = tasks.findIndex((task) => task.id === id)

  if (index >= 0) {
    tasks.splice(index, 1)
  }
}

export { tasks }
