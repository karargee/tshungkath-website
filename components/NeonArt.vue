<script setup lang="ts">
// Original neon line-art drawn in SVG. Each path draws itself in, then the sign flickers.
const props = withDefaults(defineProps<{ name: string; color?: string; delay?: number }>(), {
  color: '#ff4fa8',
  delay: 0
})

const art: Record<string, { d: string[]; c?: [number, number, number][] }> = {
  heel: {
    d: [
      'M10 70 Q10 60 24 58 Q42 56 56 42 Q66 31 79 29 Q90 28 90 38 Q90 45 83 47 Q75 50 71 60 L69 72 L10 72 Z',
      'M80 47 L86 86',
      'M24 58 Q34 63 46 58'
    ]
  },
  lips: {
    d: [
      'M8 50 Q24 30 38 36 Q46 40 50 40 Q54 40 62 36 Q76 30 92 50 Q74 76 50 76 Q26 76 8 50 Z',
      'M8 50 Q30 58 50 54 Q70 58 92 50'
    ]
  },
  cuffs: {
    d: ['M42 46 Q50 36 58 46', 'M46 41 Q50 47 54 41'],
    c: [[30, 64, 17], [70, 64, 17], [30, 64, 10], [70, 64, 10]]
  },
  crown: {
    d: ['M14 72 L19 32 L35 54 L50 22 L65 54 L81 32 L86 72 Z', 'M14 82 L86 82'],
    c: [[19, 28, 3], [50, 18, 3], [81, 28, 3]]
  },
  crop: {
    d: ['M22 82 L70 26', 'M15 90 L28 76', 'M70 26 L80 16 L88 24 L78 34 Z', 'M28 76 L32 72']
  },
  collar: {
    d: ['M12 40 Q50 70 88 40', 'M12 52 Q50 82 88 52', 'M12 40 L12 52', 'M88 40 L88 52', 'M44 64 L56 64'],
    c: [[50, 78, 8]]
  },
  lock: {
    d: ['M32 48 V36 Q32 18 50 18 Q68 18 68 36 V48', 'M24 48 H76 V86 H24 Z', 'M50 70 V78'],
    c: [[50, 64, 5]]
  },
  lipstick: {
    d: ['M38 88 V56 H62 V88 Z', 'M42 56 V42 L58 30 V56', 'M34 56 H66']
  }
}

const shape = computed(() => art[props.name] ?? art.lock)
</script>

<template>
  <svg class="neon-art" viewBox="0 0 100 100" :style="{ '--c': color, '--delay': `${delay}ms` }" aria-hidden="true">
    <g class="glow">
      <path v-for="(d, i) in shape.d" :key="'p' + i" :d="d" pathLength="1" :style="{ '--i': i }" />
      <circle v-for="(c, i) in shape.c || []" :key="'c' + i" :cx="c[0]" :cy="c[1]" :r="c[2]" pathLength="1" :style="{ '--i': shape.d.length + i }" />
    </g>
  </svg>
</template>

<style>
/* global (not scoped) so the draw-in can key off the parent's .is-visible class */
.neon-art { width: 100%; height: 100%; overflow: visible; }
.neon-art .glow {
  fill: none;
  stroke: var(--c);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  filter: drop-shadow(0 0 2px var(--c)) drop-shadow(0 0 6px var(--c)) drop-shadow(0 0 14px var(--c));
  animation: neonFlicker 6s linear infinite;
  animation-delay: calc(var(--delay) + 2.4s);
}
.neon-art path, .neon-art circle { stroke-dasharray: 1 1.01; stroke-dashoffset: 1.01; }
.is-visible .neon-art path, .is-visible .neon-art circle {
  animation: neonDraw 1.6s cubic-bezier(.6,.1,.2,1) forwards;
  animation-delay: calc(var(--delay) + 400ms + var(--i) * 260ms);
}
@keyframes neonDraw { to { stroke-dashoffset: 0; } }
@keyframes neonFlicker {
  0%, 18%, 22%, 25%, 53%, 57%, 100% { opacity: 1; }
  20%, 24%, 55% { opacity: .35; }
}
@media (prefers-reduced-motion: reduce) {
  .neon-art path, .neon-art circle { stroke-dashoffset: 0; }
}
</style>
