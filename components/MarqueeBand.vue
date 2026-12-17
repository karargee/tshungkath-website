<script setup lang="ts">
const words = ['Kneel', 'Obey', 'Domination', 'Sissy Training', 'Chastity', 'Findom', 'Tasks', 'Trans Takeover', 'Worship']
</script>

<template>
  <div class="band" aria-hidden="true">
    <div class="track">
      <template v-for="n in 2" :key="n">
        <span v-for="w in words" :key="w + n">{{ w }} <b>✦</b></span>
      </template>
    </div>
  </div>
</template>

<style scoped>
.band {
  position: relative;
  z-index: 2;
  overflow: hidden;
  padding: 1.3rem 0;
  border-block: 1px solid var(--line);
  background: linear-gradient(90deg, rgba(255,45,149,.08), rgba(139,61,255,.08));
  transform: rotate(-2deg) scale(1.04);
}
.track { display: flex; width: max-content; animation: slide 32s linear infinite; }
.band:hover .track { animation-play-state: paused; }
span {
  font-family: var(--serif);
  font-size: clamp(1.6rem, 3.5vw, 2.6rem);
  font-style: italic;
  white-space: nowrap;
  padding-right: 2.5rem;
  color: rgba(255,255,255,.85);
}
b { color: var(--pink); font-style: normal; font-size: .7em; padding-left: 2.5rem; }
@keyframes slide { to { transform: translateX(-50%); } }
</style>
