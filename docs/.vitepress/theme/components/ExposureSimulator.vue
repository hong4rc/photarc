<script setup>
// Exposure simulator — fully front-end. Drag the three sliders to see the image
// change brightness, background blur (aperture), motion blur (shutter), grain (ISO).
import { ref, computed } from 'vue'

const apertures = ['f/1.4', 'f/2', 'f/2.8', 'f/4', 'f/5.6', 'f/8', 'f/11', 'f/16']
const shutters = ['1/15', '1/30', '1/60', '1/125', '1/250', '1/500', '1/1000']
const isos = ['100', '200', '400', '800', '1600', '3200', '6400']

const ap = ref(2) // f/2.8
const sh = ref(3) // 1/125
const iso = ref(0) // 100

const TARGET = 9 // total "light" for a balanced exposure

const apLight = computed(() => apertures.length - 1 - ap.value) // smaller f → more light
const shLight = computed(() => shutters.length - 1 - sh.value) // slower → more light
const isoLight = computed(() => iso.value) // higher ISO → more light
const total = computed(() => apLight.value + shLight.value + isoLight.value)
const ev = computed(() => total.value - TARGET)

const brightness = computed(() => Math.max(0.25, Math.min(1.9, 1 + ev.value * 0.13)))
const bgBlur = computed(() => (apertures.length - 1 - ap.value) * 1.8) // wider aperture → more blur
const motion = computed(() => (shutters.length - 1 - sh.value) * 2.3) // slower shutter → more motion blur
const grain = computed(() => (iso.value / (isos.length - 1)) * 0.6) // higher ISO → more grain

const verdict = computed(() =>
  ev.value <= -3 ? 'Thiếu sáng — ảnh quá tối'
  : ev.value >= 3 ? 'Dư sáng — ảnh bị cháy'
  : 'Phơi sáng cân đối'
)
const verdictKind = computed(() =>
  ev.value <= -3 ? 'low' : ev.value >= 3 ? 'high' : 'ok'
)
</script>

<template>
  <div class="sim">
    <div class="sim-stage">
      <div class="sim-scene" :style="{ filter: `brightness(${brightness})` }">
        <div class="sim-sky"></div>
        <div class="sim-bg" :style="{ filter: `blur(${bgBlur}px)` }">
          <span class="bokeh b1"></span>
          <span class="bokeh b2"></span>
          <span class="bokeh b3"></span>
          <span class="bokeh b4"></span>
        </div>
        <div
          class="sim-mover"
          :style="{ filter: `blur(${motion}px)`, opacity: motion > 7 ? 0.65 : 1 }"
        ></div>
        <div class="sim-subject"></div>
        <div class="sim-grain" :style="{ opacity: grain }"></div>
      </div>
      <div class="sim-verdict" :class="verdictKind">{{ verdict }}</div>
    </div>

    <div class="sim-controls">
      <div class="sim-row">
        <label>Khẩu độ <b>{{ apertures[ap] }}</b></label>
        <input type="range" min="0" :max="apertures.length - 1" v-model.number="ap" />
        <small>nhỏ ngày càng khép · ảnh hưởng độ sâu trường ảnh (xóa phông)</small>
      </div>
      <div class="sim-row">
        <label>Tốc độ màn trập <b>{{ shutters[sh] }}s</b></label>
        <input type="range" min="0" :max="shutters.length - 1" v-model.number="sh" />
        <small>chậm ngày càng nhanh · ảnh hưởng nhòe chuyển động</small>
      </div>
      <div class="sim-row">
        <label>ISO <b>{{ isos[iso] }}</b></label>
        <input type="range" min="0" :max="isos.length - 1" v-model.number="iso" />
        <small>thấp ngày càng cao · ảnh hưởng nhiễu</small>
      </div>
    </div>
    <p class="sim-hint">
      Thử giữ ảnh sáng như cũ mà vẫn đổi cảm giác: mở khẩu thêm một nấc rồi tăng tốc màn trập một nấc.
    </p>
  </div>
</template>

<style scoped>
.sim {
  margin: 1.5rem 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}
.sim-stage { position: relative; }
.sim-scene {
  position: relative;
  height: 220px;
  overflow: hidden;
  transition: filter 0.15s ease;
}
.sim-sky {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, #6fa8d6 0%, #cfe3f2 60%, #8fae7a 60%, #6f9159 100%);
}
.sim-bg {
  position: absolute;
  inset: 0;
  transition: filter 0.15s ease;
}
.bokeh {
  position: absolute;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #fff7d6, #f2c14e);
  opacity: 0.85;
}
.b1 { top: 30px; left: 12%; }
.b2 { top: 60px; left: 38%; width: 30px; height: 30px; }
.b3 { top: 22px; left: 64%; width: 54px; height: 54px; }
.b4 { top: 70px; left: 84%; width: 24px; height: 24px; }
.sim-subject {
  position: absolute;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  width: 78px;
  height: 78px;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 32%, #ff8a5c, #c0392b 70%);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35);
}
.sim-mover {
  position: absolute;
  bottom: 44px;
  left: 18%;
  width: 30px;
  height: 18px;
  border-radius: 6px;
  background: #2c3e50;
  transition: filter 0.15s ease, opacity 0.15s ease;
}
.sim-grain {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
  mix-blend-mode: overlay;
}
.sim-verdict {
  padding: 0.4rem 1rem;
  font-size: 0.85rem;
  font-weight: 700;
  text-align: center;
}
.sim-verdict.ok { background: #e6f4ea; color: #1e7a43; }
.sim-verdict.low { background: #e8edf2; color: #33485c; }
.sim-verdict.high { background: #fdecea; color: #b23b2e; }
.sim-controls { padding: 1rem 1.2rem 0.4rem; }
.sim-row { margin-bottom: 0.9rem; }
.sim-row label {
  display: block;
  font-size: 0.9rem;
  margin-bottom: 0.2rem;
}
.sim-row input[type='range'] {
  width: 100%;
  accent-color: var(--vp-c-brand-1);
}
.sim-row small { color: var(--vp-c-text-2); font-size: 0.78rem; }
.sim-hint {
  margin: 0;
  padding: 0 1.2rem 1rem;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}
@media (prefers-color-scheme: dark) {
  .sim-verdict.ok { background: #1b3526; color: #7ddca0; }
  .sim-verdict.low { background: #26303a; color: #9fb4c6; }
  .sim-verdict.high { background: #3a201d; color: #f0a59a; }
}
</style>
