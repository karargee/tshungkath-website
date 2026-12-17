<script setup lang="ts">
import { brand } from '~/data/site'
</script>

<template>
  <a :href="brand.telegram" target="_blank" rel="noopener" class="tg" :aria-label="`Message ${brand.telegramHandle} on Telegram`">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9.04 15.47 8.9 19.5c.4 0 .58-.17.79-.38l1.9-1.82 3.94 2.88c.72.4 1.24.19 1.43-.67l2.6-12.18c.25-1.1-.4-1.53-1.1-1.27L3.2 11.3c-1.05.41-1.03 1-.18 1.27l3.9 1.21 9.05-5.7c.43-.28.82-.13.5.15z"/></svg>
    <span>{{ brand.telegramHandle }}</span>
  </a>
</template>

<style scoped>
.tg {
  position: fixed;
  right: 1.2rem; bottom: 1.2rem;
  z-index: 200;
  display: flex; align-items: center; gap: .55rem;
  padding: .8rem 1.2rem .8rem .9rem;
  border-radius: 999px;
  color: #fff;
  font: 600 .85rem var(--sans);
  background: linear-gradient(135deg, #2aabee, #8b3dff);
  box-shadow: 0 10px 30px -6px rgba(42,171,238,.6);
  animation: bob 3s ease-in-out infinite, enter 1s 2s cubic-bezier(.2,.9,.2,1.3) both;
  transition: transform .3s;
}
.tg:hover { transform: scale(1.06); }
.tg::before {
  content: '';
  position: absolute; inset: 0;
  border-radius: inherit;
  border: 2px solid #2aabee;
  animation: ping 2.4s ease-out infinite;
}
svg { width: 22px; height: 22px; }
@keyframes bob { 50% { translate: 0 -5px; } }
@keyframes enter { from { opacity: 0; transform: translateY(40px) scale(.6); } }
@keyframes ping { from { transform: scale(1); opacity: .8; } to { transform: scale(1.5); opacity: 0; } }
@media (max-width: 520px) { .tg span { display: none; } .tg { padding: .9rem; } }
</style>
