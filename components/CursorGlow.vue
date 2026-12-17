<script setup lang="ts">
const el = ref<HTMLElement | null>(null)

onMounted(() => {
  if (!matchMedia('(pointer: fine)').matches) return
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y
  const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY }
  addEventListener('pointermove', move)
  let raf = 0
  const tick = () => {
    cx += (x - cx) * 0.12
    cy += (y - cy) * 0.12
    if (el.value) el.value.style.transform = `translate(${cx}px, ${cy}px)`
    raf = requestAnimationFrame(tick)
  }
  tick()
  onBeforeUnmount(() => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) })
})
</script>

<template>
  <div ref="el" class="glow" aria-hidden="true" />
</template>

<style scoped>
.glow {
  position: fixed;
  top: -200px;
  left: -200px;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
  background: radial-gradient(circle, rgba(255,45,149,.16), transparent 65%);
  mix-blend-mode: screen;
}
@media (pointer: coarse) { .glow { display: none; } }
</style>
