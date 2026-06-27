<script setup>
// End-of-lesson "self-check": a few recall questions; click to reveal the answer.
// Use in markdown:
//   <SelfCheck :items="[{ q: 'Question?', a: 'Answer.' }]" />
defineProps({
  items: { type: Array, default: () => [] },
  title: { type: String, default: 'Tự kiểm tra' },
})
</script>

<template>
  <div class="pa-selfcheck">
    <p class="pa-selfcheck-title">🧠 {{ title }}</p>
    <details v-for="(it, i) in items" :key="i">
      <summary>{{ it.q }}</summary>
      <div class="pa-selfcheck-a" v-html="it.a"></div>
    </details>
  </div>
</template>
