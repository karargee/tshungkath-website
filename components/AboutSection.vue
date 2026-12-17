<script setup lang="ts">
import { about, brand, gallery } from '~/data/site'
const portrait = gallery[0] ? `/gallery/${gallery[0]}` : null
</script>

<template>
  <section id="about" class="about">
    <div class="container grid">
      <div v-reveal class="visual">
        <div class="frame">
          <img v-if="portrait" :src="portrait" :alt="`Portrait of ${brand.owner}`" />
          <div v-else class="mono">
            <span class="crown"><NeonArt name="crown" color="#ffd86b" /></span>
            <span class="k">K</span>
          </div>
        </div>
        <div class="orbit" aria-hidden="true"><span /></div>
      </div>

      <div>
        <span v-reveal class="eyebrow">About me</span>
        <h2 v-reveal="100" class="h2">Hello, I'm <em>{{ brand.owner }}</em>.</h2>
        <p v-reveal="200" class="lead">{{ about.text }}</p>
        <ul>
          <li v-for="(p, i) in about.points" :key="p" v-reveal="300 + i * 120">
            <span class="dot" /> {{ p }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about { overflow: hidden; }
.grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: clamp(3rem, 7vw, 7rem); align-items: center; }
.visual { position: relative; aspect-ratio: 4 / 5; max-width: 440px; width: 100%; justify-self: center; }
.frame {
  position: absolute; inset: 0;
  border-radius: 200px 200px 24px 24px;
  overflow: hidden;
  background: linear-gradient(160deg, #2a0f25, #12061a);
  border: 1px solid var(--line);
}
.frame img { width: 100%; height: 100%; object-fit: cover; transition: transform 1.2s; }
.visual:hover .frame img { transform: scale(1.06); }
.mono {
  height: 100%;
  display: grid; place-items: center; align-content: center;
  font-family: var(--serif);
  font-size: 14rem;
  font-style: italic;
  background: linear-gradient(135deg, var(--pink), var(--violet), var(--gold));
  background-size: 200% 200%;
  -webkit-background-clip: text; background-clip: text;
  color: transparent;
  animation: pan 8s ease-in-out infinite alternate;
}
@keyframes pan { to { background-position: 100% 100%; } }
.crown { display: block; width: 38%; margin: 0 auto .4rem; }
.k { display: block; line-height: .9; font-size: clamp(7rem, 30vw, 11rem); }
.orbit {
  position: absolute; inset: -22px;
  border: 1px dashed rgba(255,122,184,.3);
  border-radius: 220px 220px 40px 40px;
  animation: spin 30s linear infinite;
}
.orbit span {
  position: absolute; top: -6px; left: 50%;
  width: 12px; height: 12px; border-radius: 50%;
  background: var(--pink);
  box-shadow: 0 0 20px var(--pink);
}
@keyframes spin { to { rotate: 360deg; } }
.lead { color: var(--muted); font-size: 1.1rem; margin: 1.6rem 0 2rem; max-width: 52ch; }
ul { list-style: none; display: grid; gap: 1rem; }
li { display: flex; align-items: center; gap: .9rem; font-size: 1.05rem; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--pink); box-shadow: 0 0 0 5px rgba(255,45,149,.15); }
@media (max-width: 860px) { .grid { grid-template-columns: 1fr; } }
</style>
