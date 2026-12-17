<script setup lang="ts">
import { gallery, brand } from '~/data/site'

const teasers = [
  { label: 'Lingerie', art: 'lips', neon: '#ff4fa8', a: '#ff2d95', b: '#2a0820', size: 'tall' },
  { label: 'Heels & feet', art: 'heel', neon: '#c08bff', a: '#8b3dff', b: '#12061f', size: '' },
  { label: 'Leather', art: 'crop', neon: '#ffd28a', a: '#b8873a', b: '#1c0e06', size: '' },
  { label: 'Restraints', art: 'cuffs', neon: '#7fe0ff', a: '#2a7fff', b: '#071020', size: 'wide' },
  { label: 'Sissy makeovers', art: 'lipstick', neon: '#ff7ad0', a: '#c13dff', b: '#12061a', size: '' },
  { label: 'Owned', art: 'collar', neon: '#ff4f6d', a: '#ff2d55', b: '#14040a', size: 'tall' },
  { label: 'Goddess', art: 'crown', neon: '#ffd86b', a: '#e8c27a', b: '#160d04', size: '' },
  { label: 'Private', art: 'lock', neon: '#ff4fa8', a: '#ff2d95', b: '#0f0510', size: '' }
]

const images = gallery.map((f) => `/gallery/${f}`)
const active = ref<number | null>(null)

function show(i: number) { active.value = i }
function close() { active.value = null }
function step(d: number) {
  if (active.value === null) return
  active.value = (active.value + d + images.length) % images.length
}

onMounted(() => {
  const key = (e: KeyboardEvent) => {
    if (active.value === null) return
    if (e.key === 'Escape') close()
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }
  addEventListener('keydown', key)
  onBeforeUnmount(() => removeEventListener('keydown', key))
})
</script>

<template>
  <section id="gallery">
    <div class="container">
      <div class="head">
        <span v-reveal class="eyebrow">Gallery</span>
        <h2 v-reveal="100" class="h2">A <em>glimpse</em></h2>
      </div>

      <div v-if="images.length" class="masonry">
        <button
          v-for="(src, i) in images"
          :key="src"
          v-reveal="(i % 4) * 100"
          class="tile"
          @click="show(i)"
        >
          <img :src="src" alt="Gallery photo" loading="lazy" />
        </button>
      </div>

      <div v-else class="locked-grid">
        <a
          v-for="(t, i) in teasers"
          :key="i"
          v-reveal="(i % 3) * 110"
          :href="brand.telegram"
          target="_blank"
          rel="noopener"
          class="locked"
          :class="t.size"
          :style="{ '--a': t.a, '--b': t.b, '--d': `${i * -1.7}s` }"
        >
          <span class="art"><NeonArt :name="t.art" :color="t.neon" :delay="(i % 3) * 150" /></span>
          <span class="cap"><span class="lock">🔒</span> {{ t.label }}</span>
        </a>
      </div>
      <p v-if="!images.length" v-reveal class="unlock">
        Full sets unlock on Telegram:
        <a :href="brand.telegram" target="_blank" rel="noopener">{{ brand.telegramHandle }}</a>
      </p>
    </div>

    <Transition name="lb">
      <div v-if="active !== null" class="lightbox" @click.self="close">
        <button class="x" aria-label="Close" @click="close">×</button>
        <button class="nav prev" aria-label="Previous" @click="step(-1)">‹</button>
        <Transition name="swap" mode="out-in">
          <img :key="active" :src="images[active]" alt="Gallery photo" />
        </Transition>
        <button class="nav next" aria-label="Next" @click="step(1)">›</button>
      </div>
    </Transition>
  </section>
</template>

<style scoped>
.head { text-align: center; margin-bottom: 3.5rem; }
.masonry { columns: 3 260px; column-gap: 1.2rem; }
.tile {
  display: block;
  width: 100%;
  margin-bottom: 1.2rem;
  border: 0;
  padding: 0;
  border-radius: 18px;
  overflow: hidden;
  cursor: zoom-in;
  background: var(--bg-2);
  break-inside: avoid;
}
.tile img { width: 100%; transition: transform 1s cubic-bezier(.2,.8,.2,1), filter .6s; filter: saturate(.85); }
.tile:hover img { transform: scale(1.07); filter: saturate(1.1); }

.empty { position: relative; overflow: hidden; text-align: center; padding: 5rem 2rem; }
.empty p { font-family: var(--serif); font-size: 2rem; font-style: italic; }
.empty small { color: var(--muted); }
.shimmer {
  position: absolute; inset: 0;
  background: linear-gradient(110deg, transparent 30%, rgba(255,45,149,.12) 50%, transparent 70%);
  background-size: 250% 100%;
  animation: sweep 3.5s ease-in-out infinite;
}
@keyframes sweep { from { background-position: 150% 0; } to { background-position: -150% 0; } }

.locked-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-auto-rows: 200px;
  gap: 1rem;
}
.locked {
  position: relative;
  display: grid;
  place-items: center;
  align-content: center;
  gap: .6rem;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid var(--line);
  background:
    radial-gradient(circle at 30% 20%, color-mix(in srgb, var(--a) 45%, transparent), transparent 60%),
    radial-gradient(circle at 80% 90%, color-mix(in srgb, var(--a) 35%, transparent), transparent 55%),
    var(--b);
  background-size: 180% 180%;
  animation: drift 9s ease-in-out infinite alternate;
  animation-delay: var(--d);
  isolation: isolate;
}
.locked.tall { grid-row: span 2; }
.locked.wide { grid-column: span 2; }
.locked::before {
  content: '';
  position: absolute; inset: 0;
  backdrop-filter: blur(18px);
  background: repeating-linear-gradient(45deg, rgba(0,0,0,.12) 0 2px, transparent 2px 7px);
  z-index: -1;
}
.locked::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(110deg, transparent 35%, rgba(255,255,255,.14) 50%, transparent 65%);
  background-size: 250% 100%;
  animation: sweep 4s ease-in-out infinite;
  animation-delay: var(--d);
}
.art {
  width: 46%;
  max-width: 130px;
  aspect-ratio: 1;
  transition: transform .6s cubic-bezier(.2,.9,.2,1.3);
}
.locked.tall .art { width: 58%; }
.lock { display: inline-block; font-size: .9rem; transition: transform .5s cubic-bezier(.2,.9,.2,1.4); }
.locked:hover .art { transform: scale(1.1) rotate(-4deg); }
.cap {
  font-size: .72rem;
  letter-spacing: .26em;
  text-transform: uppercase;
  color: rgba(255,255,255,.85);
}
.locked:hover .lock { transform: scale(1.3) rotate(-12deg); }
.locked:hover { border-color: rgba(255,45,149,.6); }
@keyframes drift { to { background-position: 100% 100%; } }
.unlock { text-align: center; color: var(--muted); margin-top: 2rem; }
.unlock a { color: #6fd0ff; font-weight: 600; }
@media (max-width: 700px) {
  .locked-grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 160px; gap: .7rem; }
  .locked.wide { grid-column: span 2; }
  .locked.tall:nth-child(6) { grid-row: auto; }
  .cap { font-size: .6rem; letter-spacing: .16em; text-align: center; padding: 0 .5rem; }
}

.lightbox {
  position: fixed; inset: 0; z-index: 500;
  display: grid; place-items: center;
  background: rgba(7,4,10,.94);
  backdrop-filter: blur(10px);
  padding: 4rem 1rem;
}
.lightbox img { max-height: 85vh; max-width: 90vw; border-radius: 14px; box-shadow: 0 30px 80px rgba(0,0,0,.6); }
.lightbox button { position: absolute; background: none; border: 0; color: #fff; cursor: pointer; font-size: 3rem; line-height: 1; opacity: .7; transition: opacity .3s; }
.lightbox button:hover { opacity: 1; }
.x { top: 1.2rem; right: 1.6rem; }
.prev { left: 1.2rem; }
.next { right: 1.2rem; }
.lb-enter-active, .lb-leave-active { transition: opacity .4s; }
.lb-enter-from, .lb-leave-to { opacity: 0; }
.swap-enter-active, .swap-leave-active { transition: opacity .3s, transform .3s; }
.swap-enter-from { opacity: 0; transform: scale(.96); }
.swap-leave-to { opacity: 0; transform: scale(1.02); }
</style>
