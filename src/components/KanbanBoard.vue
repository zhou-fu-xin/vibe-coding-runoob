<script setup lang="ts">
import type { Task, TaskStatus } from '../types/task'

const props = defineProps<{
  tasks: Task[]
}>()

const emit = defineEmits<{
  updateTaskStatus: [id: string, status: TaskStatus]
  toggle: [id: string]
  advance: [id: string]
  delete: [id: string]
}>()

const columns: Array<{ key: TaskStatus; title: string; description: string }> = [
  { key: 'todo', title: '待办', description: '准备开始的任务' },
  { key: 'in-progress', title: '进行中', description: '正在推进的任务' },
  { key: 'done', title: '已完成', description: '已经完成的任务' },
]

function getColumnTasks(status: TaskStatus) {
  return props.tasks.filter((task) => task.status === status)
}

function handleDrop(status: TaskStatus, event: DragEvent) {
  event.preventDefault()
  const taskId = event.dataTransfer?.getData('text/plain')

  if (taskId) {
    emit('updateTaskStatus', taskId, status)
  }
}

function handleDragStart(taskId: string, event: DragEvent) {
  event.dataTransfer?.setData('text/plain', taskId)
  event.dataTransfer!.effectAllowed = 'move'
}
</script>

<template>
  <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    <section
      v-for="column in columns"
      :key="column.key"
      class="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800"
      @dragover.prevent
      @drop="handleDrop(column.key, $event)"
    >
      <div class="mb-4">
        <h3 class="text-lg font-semibold text-slate-900 dark:text-slate-100">{{ column.title }}</h3>
        <p class="text-sm text-slate-500 dark:text-slate-400">{{ column.description }}</p>
      </div>

      <div v-if="getColumnTasks(column.key).length" class="space-y-3">
        <article
          v-for="task in getColumnTasks(column.key)"
          :key="task.id"
          draggable="true"
          class="cursor-move rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
          @dragstart="handleDragStart(task.id, $event)"
        >
          <div class="flex items-start justify-between gap-2">
            <div>
              <p class="text-sm font-semibold text-slate-900 dark:text-slate-100">{{ task.title }}</p>
              <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">{{ task.description }}</p>
            </div>
            <button class="text-sm text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" @click="emit('delete', task.id)">×</button>
          </div>

          <div class="mt-3 flex items-center justify-between gap-2">
            <span class="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-300">
              {{ task.priority === 'high' ? '高' : task.priority === 'medium' ? '中' : '低' }}
            </span>
            <div class="flex items-center gap-2">
              <button
                v-if="task.status === 'todo'"
                class="text-sm font-medium text-indigo-600 dark:text-indigo-400"
                @click="emit('advance', task.id)"
              >
                开始
              </button>
              <button
                v-else
                class="text-sm font-medium text-indigo-600 dark:text-indigo-400"
                @click="emit('toggle', task.id)"
              >
                {{ task.status === 'done' ? '撤销' : '完成' }}
              </button>
            </div>
          </div>
        </article>
      </div>

      <div v-else class="rounded-xl border border-dashed border-slate-300 bg-white/70 p-6 text-center text-sm text-slate-500 dark:border-slate-600 dark:bg-slate-900/70 dark:text-slate-400">
        暂无任务
      </div>
    </section>
  </div>
</template>
