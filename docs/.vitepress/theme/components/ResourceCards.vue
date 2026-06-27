<script setup>
// Further-learning resources — links to USEFUL pages outside Photarc.
// Each card is a link that opens the source in a new tab. Pure front-end.
import resources from '../data/resources.json'

function host(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}
</script>

<template>
  <div class="rc-grid">
    <a
      v-for="(r, i) in resources"
      :key="i"
      class="rc-card"
      :href="r.url"
      target="_blank"
      rel="noopener"
    >
      <span class="rc-cat">{{ r.cat }}</span>
      <strong class="rc-title">{{ r.title }} <span class="rc-ext">↗</span></strong>
      <span class="rc-desc">{{ r.desc }}</span>
      <span class="rc-host">{{ host(r.url) }}</span>
    </a>
  </div>
</template>

<style scoped>
.rc-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
  margin: 1.5rem 0;
}
.rc-card {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 0.9rem 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  text-decoration: none !important;
  color: inherit;
  transition: border-color 0.15s, transform 0.15s;
}
.rc-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}
.rc-cat {
  align-self: flex-start;
  font-size: 0.7rem;
  padding: 0.12rem 0.5rem;
  border-radius: 999px;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
}
.rc-title {
  font-size: 0.98rem;
  color: var(--vp-c-text-1);
}
.rc-ext { color: var(--vp-c-brand-1); font-size: 0.85rem; }
.rc-desc {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  line-height: 1.45;
}
.rc-host {
  margin-top: auto;
  font-size: 0.76rem;
  color: var(--vp-c-brand-1);
}
</style>
