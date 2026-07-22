<script setup lang="ts">
import type { Task } from '../types/task'

const props = defineProps<{
  task: Task
}>()

const emit = defineEmits<{
  toggle: [id: string]
  advance: [id: string]
  delete: [id: string]
}>()

function getPriorityBorder(priority: Task['priority']) {
  switch (priority) {
    case 'high':
      return 'border-l-red-500'
    case 'medium':
      return 'border-l-amber-400'
    case 'low':
      return 'border-l-emerald-500'
    default:
      return 'border-l-slate-300'
  }
}

function getPriorityLabel(priority: Task['priority']) {
  switch (priority) {
    case 'low':
      return '低'
    case 'medium':
      return '中'
    case 'high':
      return '高'
    default:
      return '中'
  }
}

function getPriorityClasses(priority: Task['priority']) {
  switch (priority) {
    case 'low':
      return 'bg-emerald-50 text-emerald-700'
    case 'medium':
      return 'bg-amber-50 text-amber-700'
    case 'high':
      return 'bg-rose-50 text-rose-700'
    default:
      return 'bg-slate-50 text-slate-700'
  }
}
</script>

<template>
  <article
    class="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:scale-[1.02] hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
    :class="getPriorityBorder(props.task.priority)"
  >
    <div class="flex items-start gap-3">
      <input
        :checked="props.task.status === 'done'"
        class="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        type="checkbox"
        @change="emit('toggle', props.task.id)"
      />

      <div class="min-w-0 flex-1">
        <div class="flex items-start justify-between gap-3">
          <div class="space-y-2">
            <h3
              class="text-lg font-semibold text-slate-900 dark:text-slate-100"
              :class="props.task.status === 'done' ? 'text-slate-400 line-through dark:text-slate-500' : ''"
            >
              {{ props.task.title }}
            </h3>
            <p class="text-sm leading-6 text-slate-600 dark:text-slate-400">{{ props.task.description }}</p>
          </div>

          <button
            class="flex h-10 w-10 items-center justify-center rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
            aria-label="删除任务"
            @click.stop="emit('delete', props.task.id)"
          >
            ×
          </button>
        </div>

        <div class="mt-4 flex flex-wrap items-center gap-2">
          <span :class="['rounded-full px-2.5 py-1 text-xs font-medium', getPriorityClasses(props.task.priority)]">
            优先级 {{ getPriorityLabel(props.task.priority) }}
          </span>
          <span class="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-300">
            截止 {{ props.task.dueDate || '未设置' }}
          </span>
        </div>

        <div class="mt-4 flex flex-wrap gap-2">
          <button
            v-if="props.task.status === 'todo'"
            class="h-10 rounded-full bg-indigo-600 px-4 text-sm font-medium text-white transition hover:bg-indigo-700"
            @click="emit('advance', props.task.id)"
          >
            开始处理
          </button>
          <button
            v-else-if="props.task.status === 'in-progress'"
            class="h-10 rounded-full border border-slate-300 px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
            @click="emit('toggle', props.task.id)"
          >
            标记完成
          </button>
        </div>
      </div>
    </div>
  </article>
</template>
