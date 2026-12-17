<script setup lang="ts">
import { services } from '~/data/site'
</script>

<template>
  <section id="services" class="services">
    <div class="container">
      <div class="head">
        <span v-reveal class="eyebrow">What I offer</span>
        <h2 v-reveal="100" class="h2">Premium <em>services</em></h2>
      </div>
      <div class="grid">
        <div v-for="(s, i) in services" :key="s.title" v-reveal="i * 120">
          <TiltCard>
            <article class="card glass">
              <span class="num">0{{ i + 1 }}</span>
              <span class="icon">{{ s.icon }}</span>
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
            </article>
          </TiltCard>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services { background: linear-gradient(180deg, transparent, var(--bg-2) 30%, var(--bg-2) 70%, transparent); }
.head { text-align: center; margin-bottom: 4rem; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem; }
.card {
  position: relative;
  height: 100%;
  padding: 2.4rem 2rem;
  overflow: hidden;
  transition: border-color .4s;
}
.card:hover { border-color: rgba(255,45,149,.45); }
.num {
  position: absolute; top: 1.4rem; right: 1.6rem;
  font-family: var(--serif);
  font-size: 1rem;
  color: rgba(255,255,255,.3);
}
.icon {
  display: grid; place-items: center;
  width: 64px; height: 64px;
  border-radius: 18px;
  font-size: 1.8rem;
  background: linear-gradient(135deg, rgba(255,45,149,.2), rgba(139,61,255,.2));
  margin-bottom: 1.6rem;
  transform: translateZ(40px);
  transition: transform .5s cubic-bezier(.2,.8,.2,1);
}
.card:hover .icon { transform: translateZ(40px) rotate(-8deg) scale(1.1); }
h3 { font-family: var(--serif); font-weight: 500; font-size: 1.7rem; margin-bottom: .6rem; transform: translateZ(25px); }
p { color: var(--muted); transform: translateZ(15px); }
</style>
