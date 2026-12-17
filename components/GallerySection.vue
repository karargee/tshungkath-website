<script setup lang="ts">
import { gallery } from '~/data/site'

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

      <div v-else v-reveal class="empty glass">
        <div class="shimmer" />
        <p>New photos coming soon.</p>
        <small>Follow on Twitter or Telegram for the latest.</small>
      </div>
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
