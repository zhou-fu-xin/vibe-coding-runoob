<script setup lang="ts">
import { computed, ref } from 'vue'
import TaskCard from './TaskCard.vue'
import type { Task, TaskStatus } from '../types/task'

const props = defineProps<{
  tasks: Task[]
}>()

const emit = defineEmits<{
  toggle: [id: string]
  advance: [id: string]
  delete: [id: string]
}>()

const activeFilter = ref<'all' | TaskStatus>('all')

const filteredTasks = computed(() => {
  const sortedTasks = [...props.tasks].sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  if (activeFilter.value === 'all') {
    return sortedTasks
  }

  return sortedTasks.filter((task) => task.status === activeFilter.value)
})

function getFilterLabel(filter: 'all' | TaskStatus) {
  switch (filter) {
    case 'all':
      return '全部'
    case 'todo':
      return '待办'
    case 'in-progress':
      return '进行中'
    case 'done':
      return '完成'
    default:
      return '全部'
  }
}

const filters: Array<'all' | TaskStatus> = ['all', 'todo', 'in-progress', 'done']
</script>

<template>
  <section class="space-y-4">
    <div class="flex flex-wrap gap-2">
      <button
        v-for="filter in filters"
        :key="filter"
        class="h-11 min-w-[72px] rounded-full px-3 text-sm font-medium transition"
        :class="activeFilter === filter
          ? 'bg-indigo-600 text-white shadow-sm'
          : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'"
        @click="activeFilter = filter"
      >
        {{ getFilterLabel(filter) }}
      </button>
    </div>

    <div v-if="filteredTasks.length" class="grid gap-4">
      <TaskCard
        v-for="task in filteredTasks"
        :key="task.id"
        :task="task"
        @toggle="emit('toggle', $event)"
        @advance="emit('advance', $event)"
        @delete="emit('delete', $event)"
      />
    </div>

    <div v-else class="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <p class="text-lg font-medium text-slate-700 dark:text-slate-300">还没有任务，点击下方按钮创建第一个吧</p>
    </div>
  </section>
</template>
