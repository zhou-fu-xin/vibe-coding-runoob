<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'

const STORAGE_KEY = 'vibe-coding-runoob-theme'
const isDark = ref(false)

function applyTheme(value: boolean) {
  const root = document.documentElement
  root.classList.toggle('dark', value)
  root.setAttribute('data-theme', value ? 'dark' : 'light')
  localStorage.setItem(STORAGE_KEY, value ? 'dark' : 'light')
}

function resolveInitialTheme() {
  const storedTheme = localStorage.getItem(STORAGE_KEY)

  if (storedTheme === 'dark' || storedTheme === 'light') {
    return storedTheme === 'dark'
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

onMounted(() => {
  isDark.value = resolveInitialTheme()
  applyTheme(isDark.value)
})

watch(isDark, (value) => {
  applyTheme(value)
})
</script>

<template>
  <button
    class="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:w-auto sm:px-3"
    type="button"
    @click="isDark = !isDark"
  >
    {{ isDark ? '🌙 深色' : '☀️ 明亮' }}
  </button>
</template>
