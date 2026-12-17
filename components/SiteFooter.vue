<script setup lang="ts">
import { brand } from '~/data/site'
const year = new Date().getFullYear()
</script>

<template>
  <footer>
    <div class="container">
      <div v-reveal class="big">{{ brand.name }}</div>
      <div class="row">
        <span>© {{ year }} {{ brand.name }}. 18+ only. All rights reserved.</span>
        <div class="links">
          <a v-for="s in brand.socials" :key="s.href" :href="s.href" target="_blank" rel="noopener">{{ s.label }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer { position: relative; padding: 4rem 0 2rem; border-top: 1px solid var(--line); overflow: hidden; }
.big {
  font-family: var(--serif);
  font-weight: 700;
  font-size: clamp(4rem, 17vw, 15rem);
  line-height: .9;
  text-align: center;
  letter-spacing: -0.04em;
  background: linear-gradient(180deg, rgba(255,255,255,.14), transparent 85%);
  -webkit-background-clip: text; background-clip: text;
  color: transparent;
  user-select: none;
}
.row { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-top: 2rem; font-size: .85rem; color: var(--muted); }
.links { display: flex; gap: 1.4rem; }
.links a:hover { color: var(--rose); }
</style>
