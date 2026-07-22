<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Task, TaskPriority, TaskStatus } from '../types/task'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  submit: [task: Task]
}>()

const form = ref({
  title: '',
  description: '',
  dueDate: '',
  priority: 'medium' as TaskPriority,
})

const titleError = ref('')

const isOpen = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:modelValue', value),
})

function closeModal() {
  isOpen.value = false
  resetForm()
}

function resetForm() {
  form.value = {
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium',
  }
  titleError.value = ''
}

function handleSubmit() {
  if (!form.value.title.trim()) {
    titleError.value = '标题不能为空'
    return
  }

  const newTask: Task = {
    id: crypto.randomUUID(),
    title: form.value.title.trim(),
    description: form.value.description.trim(),
    status: 'todo' as TaskStatus,
    priority: form.value.priority,
    dueDate: form.value.dueDate,
    createdAt: new Date().toISOString().slice(0, 10),
  }

  emit('submit', newTask)
  closeModal()
}

function handleBackdropClick(event: MouseEvent) {
  if (event.target === event.currentTarget) {
    closeModal()
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeModal()
  }
}

watch(
  () => props.modelValue,
  (value) => {
    if (value) {
      window.addEventListener('keydown', handleKeydown)
    } else {
      window.removeEventListener('keydown', handleKeydown)
    }
  },
)

onMounted(() => {
  if (props.modelValue) {
    window.addEventListener('keydown', handleKeydown)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 px-0 sm:items-center sm:px-4"
      @click="handleBackdropClick"
    >
      <div class="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-xl dark:bg-slate-800 sm:rounded-2xl sm:p-6" @click.stop>
        <div class="flex items-start justify-between">
          <div>
            <h3 class="text-lg font-semibold text-slate-900 dark:text-slate-100">新建任务</h3>
            <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">填写任务信息并添加到你的列表中</p>
          </div>
          <button class="flex h-10 w-10 items-center justify-center rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200" @click="closeModal">
            ×
          </button>
        </div>

        <form class="mt-6 space-y-4" @submit.prevent="handleSubmit">
          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300" for="task-title">标题</label>
            <input
              id="task-title"
              v-model="form.title"
              class="w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base text-slate-900 outline-none ring-0 transition focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
              placeholder="输入任务标题"
              @input="titleError = ''"
            />
            <p v-if="titleError" class="mt-1 text-sm text-red-500">{{ titleError }}</p>
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300" for="task-description">描述</label>
            <textarea
              id="task-description"
              v-model="form.description"
              class="w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
              placeholder="输入任务描述"
              rows="3"
            />
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300" for="task-due-date">截止日期</label>
            <input
              id="task-due-date"
              v-model="form.dueDate"
              class="w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
              type="date"
            />
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300" for="task-priority">优先级</label>
            <select
              id="task-priority"
              v-model="form.priority"
              class="w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
            >
              <option value="low">低</option>
              <option value="medium">中</option>
              <option value="high">高</option>
            </select>
          </div>

          <div class="flex justify-end gap-3 pt-2">
            <button type="button" class="h-11 rounded-full px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700" @click="closeModal">
              取消
            </button>
            <button type="submit" class="h-11 rounded-full bg-indigo-600 px-4 text-sm font-medium text-white transition hover:bg-indigo-700">
              创建任务
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>
