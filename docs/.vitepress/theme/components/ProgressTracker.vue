<script setup>
// Reading-progress tracker — stored entirely in the browser (localStorage),
// no account or server needed.
import { ref, onMounted, watch } from 'vue'
import { useData } from 'vitepress'

const { page, frontmatter } = useData()
const KEY = 'photarc-progress'
const done = ref(false)
const count = ref(0)

function load() {
  if (typeof localStorage === 'undefined') return {}
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}')
  } catch {
    return {}
  }
}

function refresh() {
  const data = load()
  done.value = !!data[page.value.relativePath]
  count.value = Object.values(data).filter(Boolean).length
}

function toggle() {
  const data = load()
  if (data[page.value.relativePath]) delete data[page.value.relativePath]
  else data[page.value.relativePath] = true
  localStorage.setItem(KEY, JSON.stringify(data))
  refresh()
}

onMounted(refresh)
watch(() => page.value.relativePath, refresh)
</script>

<template>
  <div class="pa-progress" v-if="frontmatter.layout !== 'home'">
    <label>
      <input type="checkbox" :checked="done" @change="toggle" />
      {{ done ? 'Đã đọc xong bài này ✓' : 'Đánh dấu đã đọc xong' }}
    </label>
    <span class="pa-progress-count" v-if="count">· bạn đã đánh dấu {{ count }} bài</span>
  </div>
</template>
