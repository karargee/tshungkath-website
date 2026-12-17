<script setup lang="ts">
const card = ref<HTMLElement | null>(null)

function move(e: PointerEvent) {
  const el = card.value
  if (!el || e.pointerType !== 'mouse') return
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  el.style.setProperty('--rx', `${(0.5 - y) * 14}deg`)
  el.style.setProperty('--ry', `${(x - 0.5) * 14}deg`)
  el.style.setProperty('--mx', `${x * 100}%`)
  el.style.setProperty('--my', `${y * 100}%`)
}
function reset() {
  card.value?.style.setProperty('--rx', '0deg')
  card.value?.style.setProperty('--ry', '0deg')
}
</script>

<template>
  <div ref="card" class="tilt" @pointermove="move" @pointerleave="reset">
    <slot />
  </div>
</template>

<style scoped>
.tilt {
  --rx: 0deg; --ry: 0deg; --mx: 50%; --my: 50%;
  position: relative;
  height: 100%;
  transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry));
  transform-style: preserve-3d;
  transition: transform .5s cubic-bezier(.2,.8,.2,1);
  border-radius: 22px;
}
.tilt::before {
  content: '';
  position: absolute; inset: 0;
  border-radius: inherit;
  background: radial-gradient(420px circle at var(--mx) var(--my), rgba(255,45,149,.22), transparent 45%);
  opacity: 0;
  transition: opacity .4s;
  pointer-events: none;
  z-index: 1;
}
.tilt:hover::before { opacity: 1; }
</style>
