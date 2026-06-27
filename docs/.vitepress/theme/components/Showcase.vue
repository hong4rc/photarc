<script setup>
// Example showcase — filter by concept/genre. All images are freely licensed,
// self-hosted, and credited to the original. Fully front-end (static data).
// Clicking an image opens a full-size popup (lightbox); the lesson link and the
// original-source link sit below each image as text links.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { withBase } from 'vitepress'
import items from '../data/showcase.json'

const allTags = computed(() => {
  const s = new Set()
  items.forEach((it) => it.tags.forEach((t) => s.add(t)))
  return ['Tất cả', ...Array.from(s).sort((a, b) => a.localeCompare(b, 'vi'))]
})
const activeTag = ref('Tất cả')
const shown = computed(() =>
  activeTag.value === 'Tất cả' ? items : items.filter((it) => it.tags.includes(activeTag.value))
)

// Lightbox
const lightbox = ref(null)
function open(it) {
  lightbox.value = it
}
function close() {
  lightbox.value = null
}
function onKey(e) {
  if (e.key === 'Escape') close()
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="sc">
    <div class="sc-filters">
      <button
        v-for="t in allTags"
        :key="t"
        class="sc-chip"
        :class="{ active: activeTag === t }"
        @click="activeTag = t"
      >
        {{ t }}
      </button>
    </div>

    <div class="sc-grid">
      <figure v-for="(it, i) in shown" :key="i" class="sc-card">
        <button class="sc-imgbtn" @click="open(it)" :title="'Phóng to: ' + it.title">
          <img :src="withBase(it.img)" :alt="it.title" loading="lazy" />
          <span class="sc-zoom">⤢</span>
        </button>
        <figcaption>
          <strong>{{ it.title }}</strong>
          <span class="sc-tags">
            <span v-for="t in it.tags" :key="t" class="sc-tag">{{ t }}</span>
          </span>
          <span class="sc-why">{{ it.why }}</span>
          <span v-if="it.settings" class="sc-set">📷 {{ it.settings }}</span>
          <span class="sc-meta">
            <a v-if="it.page" class="sc-open" :href="withBase(it.page)">Có trong bài học →</a>
            <a class="sc-src" :href="it.source" target="_blank" rel="noopener">
              Ảnh gốc: {{ it.author }} ↗
            </a>
          </span>
        </figcaption>
      </figure>
    </div>

    <p class="sc-note">
      Mọi ảnh đều thuộc giấy phép tự do (CC / phạm vi công cộng) từ Wikimedia Commons, tự lưu trữ
      và ghi công đầy đủ ở trang <a :href="withBase('/reference/credits')">Nguồn ảnh &amp; ghi công</a>.
    </p>

    <!-- Lightbox -->
    <div v-if="lightbox" class="sc-lb" @click="close">
      <button class="sc-lb-x" @click="close" aria-label="Đóng">✕</button>
      <figure class="sc-lb-fig" @click.stop>
        <img :src="withBase(lightbox.img)" :alt="lightbox.title" />
        <figcaption>
          <strong>{{ lightbox.title }}</strong>
          <span class="sc-lb-why">{{ lightbox.why }}</span>
          <span v-if="lightbox.settings" class="sc-set">📷 {{ lightbox.settings }}</span>
          <span class="sc-lb-links">
            <a v-if="lightbox.page" :href="withBase(lightbox.page)">Có trong bài học →</a>
            <a :href="lightbox.source" target="_blank" rel="noopener">Ảnh gốc: {{ lightbox.author }} ↗</a>
          </span>
        </figcaption>
      </figure>
    </div>
  </div>
</template>

<style scoped>
.sc { margin: 1.5rem 0; }
.sc-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1.2rem;
}
.sc-chip {
  font-size: 0.82rem;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: transparent;
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: all 0.15s;
}
.sc-chip:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }
.sc-chip.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #fff;
}

.sc-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(420px, 1fr));
  gap: 1.5rem;
}
@media (max-width: 520px) {
  .sc-grid { grid-template-columns: 1fr; }
}
.sc-card {
  margin: 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
  display: flex;
  flex-direction: column;
}
.sc-imgbtn {
  position: relative;
  display: block;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
  line-height: 0;
}
.sc-card img {
  width: 100%;
  height: auto;
  display: block;
  transition: opacity 0.15s;
}
.sc-imgbtn:hover img { opacity: 0.92; }
.sc-zoom {
  position: absolute;
  right: 0.55rem;
  bottom: 0.55rem;
  font-size: 0.95rem;
  line-height: 1;
  padding: 0.3rem 0.45rem;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  opacity: 0;
  transition: opacity 0.15s;
}
.sc-imgbtn:hover .sc-zoom { opacity: 1; }
.sc-card figcaption {
  padding: 0.8rem 1rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.9rem;
}
.sc-tags { display: flex; flex-wrap: wrap; gap: 0.3rem; }
.sc-tag {
  font-size: 0.7rem;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
}
.sc-why { color: var(--vp-c-text-2); line-height: 1.5; }
.sc-set {
  font-size: 0.78rem;
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}
.sc-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem 1rem;
  align-items: center;
  margin-top: 0.15rem;
}
.sc-open { font-size: 0.8rem; font-weight: 600; }
.sc-src { font-size: 0.78rem; color: var(--vp-c-text-2); }
.sc-note { margin-top: 1.2rem; font-size: 0.8rem; color: var(--vp-c-text-2); }

/* Lightbox */
.sc-lb {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  cursor: zoom-out;
}
.sc-lb-fig {
  margin: 0;
  max-width: 92vw;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  cursor: default;
}
.sc-lb-fig img {
  max-width: 92vw;
  max-height: 74vh;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 8px;
  align-self: center;
}
.sc-lb-fig figcaption {
  color: #eee;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.9rem;
  text-align: center;
}
.sc-lb-why { color: #c9c9c9; }
.sc-lb-links { display: flex; gap: 1.2rem; justify-content: center; margin-top: 0.2rem; }
.sc-lb-links a { color: #6cb6ff; font-size: 0.85rem; }
.sc-lb-x {
  position: fixed;
  top: 1rem;
  right: 1.2rem;
  font-size: 1.4rem;
  line-height: 1;
  background: none;
  border: 0;
  color: #fff;
  cursor: pointer;
  padding: 0.3rem 0.5rem;
}
</style>
