<script setup lang="ts">
import { ref } from 'vue'
import KanbanBoard from './components/KanbanBoard.vue'
import TaskList from './components/TaskList.vue'
import TaskModal from './components/TaskModal.vue'
import ThemeToggle from './components/ThemeToggle.vue'
import { addTask, deleteTask, tasks, updateTask } from './stores/taskStore'
import type { Task, TaskStatus } from './types/task'

const isModalOpen = ref(false)
const activeView = ref<'list' | 'kanban'>('list')
const isMenuOpen = ref(false)

function toggleTask(id: string) {
  const target = tasks.find((task) => task.id === id)

  if (target) {
    updateTask(id, {
      status: target.status === 'done' ? 'todo' : 'done',
    })
  }
}

function advanceTask(id: string) {
  const target = tasks.find((task) => task.id === id)

  if (target && target.status === 'todo') {
    updateTask(id, { status: 'in-progress' })
  }
}

function handleAddTask(task: Task) {
  addTask(task)
}

function handleUpdateTaskStatus(id: string, status: TaskStatus) {
  updateTask(id, { status })
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-800 transition-colors dark:bg-slate-900 dark:text-slate-200">
    <header class="border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div>
          <p class="text-[11px] font-semibold uppercase tracking-[0.25em] text-indigo-600 sm:text-sm">Task Manager</p>
          <h1 class="text-lg font-semibold text-slate-900 dark:text-slate-100 sm:text-xl">Vibe Coding Runoob</h1>
        </div>
        <div class="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <button
            class="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:hidden"
            type="button"
            @click="isMenuOpen = !isMenuOpen"
            aria-label="切换菜单"
          >
            ☰
          </button>
          <button
            class="hidden h-11 items-center rounded-full bg-indigo-600 px-4 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 sm:inline-flex"
            @click="isModalOpen = true"
          >
            新建任务
          </button>
        </div>
      </div>

      <div v-if="isMenuOpen" class="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900 sm:hidden">
        <button
          class="flex h-11 w-full items-center justify-center rounded-full bg-indigo-600 px-4 text-sm font-medium text-white shadow-sm"
          @click="isModalOpen = true"
        >
          新建任务
        </button>
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-4 py-4 sm:px-6 sm:py-8 lg:px-8">
      <section class="mb-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:mb-6 sm:p-6">
        <div class="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p class="text-sm font-medium text-indigo-600">今日概览</p>
            <h2 class="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100 sm:text-2xl">保持节奏，推进你的目标</h2>
          </div>
          <div class="rounded-xl bg-indigo-50 px-4 py-3 text-sm text-indigo-700 dark:bg-slate-700 dark:text-indigo-200">
            共 {{ tasks.length }} 个任务，继续加油
          </div>
        </div>
      </section>

      <div class="mb-4 flex gap-2 sm:mb-6">
        <button
          class="h-11 flex-1 rounded-full px-4 text-sm font-medium transition sm:flex-none"
          :class="activeView === 'list' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'"
          @click="activeView = 'list'"
        >
          列表
        </button>
        <button
          class="rounded-full px-4 py-2 text-sm font-medium transition"
          :class="activeView === 'kanban' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'"
          @click="activeView = 'kanban'"
        >
          看板
        </button>
      </div>

      <TaskList v-if="activeView === 'list'" :tasks="tasks" @toggle="toggleTask" @advance="advanceTask" @delete="deleteTask" />
      <KanbanBoard
        v-else
        :tasks="tasks"
        @toggle="toggleTask"
        @advance="advanceTask"
        @delete="deleteTask"
        @update-task-status="handleUpdateTaskStatus"
      />
    </main>

    <TaskModal v-model="isModalOpen" @submit="handleAddTask" />
  </div>
</template>
