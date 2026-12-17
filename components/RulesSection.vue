<script setup lang="ts">
import { rules } from '~/data/site'

const tabs = [
  { key: 'sub', label: 'Serving me as a sub' },
  { key: 'vers', label: 'Switch & vers play' }
] as const
const active = ref<'sub' | 'vers'>('sub')
</script>

<template>
  <section id="rules" class="rules">
    <div class="container">
      <div class="head">
        <span v-reveal class="eyebrow">Protocol</span>
        <h2 v-reveal="100" class="h2">My <em>rules</em></h2>
        <p v-reveal="200" class="sub">Read them. Learn them. Break them and find out.</p>
      </div>

      <div class="cols">
        <div v-reveal class="card glass hard">
          <h3><span>⛓</span> Non-negotiable</h3>
          <ol>
            <li v-for="(r, i) in rules.universal" :key="r" :style="{ '--i': i }">{{ r }}</li>
          </ol>
        </div>

        <div v-reveal="150" class="card glass">
          <div class="tabs">
            <button v-for="t in tabs" :key="t.key" :class="{ on: active === t.key }" @click="active = t.key">
              {{ t.label }}
            </button>
          </div>
          <Transition name="flip" mode="out-in">
            <ol :key="active">
              <li v-for="(r, i) in rules[active]" :key="r" :style="{ '--i': i }">{{ r }}</li>
            </ol>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.head { text-align: center; margin-bottom: 3.5rem; }
.sub { color: var(--muted); font-family: var(--serif); font-style: italic; font-size: 1.3rem; margin-top: .8rem; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
.card { padding: clamp(1.8rem, 4vw, 2.8rem); }
.hard {
  border-color: rgba(255,45,149,.35);
  background: linear-gradient(160deg, rgba(255,45,149,.1), rgba(255,255,255,.02));
}
h3 { font-family: var(--serif); font-weight: 500; font-size: 1.9rem; margin-bottom: 1.4rem; display: flex; gap: .7rem; align-items: center; }
h3 span { display: inline-block; animation: swing 3s ease-in-out infinite; transform-origin: top center; }
@keyframes swing { 50% { transform: rotate(14deg); } }
ol { list-style: none; counter-reset: r; display: grid; gap: 1rem; }
li {
  counter-increment: r;
  display: grid; grid-template-columns: 2.4rem 1fr; gap: .6rem;
  align-items: baseline;
  animation: in .6s cubic-bezier(.2,.8,.2,1) both;
  animation-delay: calc(var(--i) * 80ms);
}
li::before {
  content: counter(r, decimal-leading-zero);
  font-family: var(--serif);
  font-style: italic;
  color: var(--pink);
  font-size: 1.2rem;
}
@keyframes in { from { opacity: 0; transform: translateX(-16px); } }
.tabs { display: flex; gap: .5rem; flex-wrap: wrap; margin-bottom: 1.6rem; }
.tabs button {
  font: 600 .74rem var(--sans); letter-spacing: .12em; text-transform: uppercase;
  color: var(--muted); background: none;
  border: 1px solid var(--line); border-radius: 999px;
  padding: .65rem 1.1rem; cursor: pointer; transition: all .3s;
}
.tabs button.on { color: #fff; border-color: transparent; background: linear-gradient(120deg, var(--pink), var(--violet)); }
.flip-enter-active, .flip-leave-active { transition: opacity .25s; }
.flip-enter-from, .flip-leave-to { opacity: 0; }
@media (max-width: 860px) { .cols { grid-template-columns: 1fr; } }
</style>
