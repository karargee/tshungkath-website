<script setup lang="ts">
import { pricing } from '~/data/site'

const active = ref(0)
const plan = computed(() => pricing[active.value])
const range = computed(() => {
  const p = plan.value.items.map((i) => i[1])
  return `$${Math.min(...p)} – $${Math.max(...p)}`
})
</script>

<template>
  <section id="pricing">
    <div class="container">
      <div class="head">
        <span v-reveal class="eyebrow">Rates</span>
        <h2 v-reveal="100" class="h2">Session <em>pricing</em></h2>
      </div>

      <div v-reveal="150" class="tabs" role="tablist">
        <button
          v-for="(p, i) in pricing"
          :key="p.tag"
          role="tab"
          :aria-selected="active === i"
          :class="{ on: active === i }"
          @click="active = i"
        >
          {{ p.tag }}
        </button>
      </div>

      <div v-reveal="250" class="panel glass">
        <Transition name="fade" mode="out-in">
          <div :key="active" class="inner">
            <div class="top">
              <h3>{{ plan.title }}</h3>
              <span class="range">{{ range }}</span>
            </div>
            <ul>
              <li v-for="(it, i) in plan.items" :key="it[0] + it[1]" :style="{ '--i': i }">
                <span>{{ it[0] }}</span>
                <span class="leader" />
                <strong>${{ it[1] }}</strong>
              </li>
            </ul>
            <a href="#contact" class="btn btn-primary">Request this session</a>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.head { text-align: center; margin-bottom: 3rem; }
.tabs {
  display: flex; flex-wrap: wrap; justify-content: center; gap: .6rem;
  margin-bottom: 2rem;
}
.tabs button {
  font: 600 .78rem var(--sans);
  letter-spacing: .16em;
  text-transform: uppercase;
  color: var(--muted);
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: .75rem 1.4rem;
  cursor: pointer;
  transition: all .35s;
}
.tabs button:hover { color: #fff; border-color: rgba(255,255,255,.3); }
.tabs button.on {
  color: #fff;
  border-color: transparent;
  background: linear-gradient(120deg, var(--pink), var(--violet));
  box-shadow: 0 8px 30px -8px rgba(255,45,149,.7);
}
.panel { max-width: 760px; margin: 0 auto; padding: clamp(2rem, 5vw, 3.5rem); }
.top { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; flex-wrap: wrap; margin-bottom: 2rem; }
h3 { font-family: var(--serif); font-weight: 500; font-size: 2.2rem; }
.range { color: var(--gold); font-family: var(--serif); font-size: 1.4rem; font-style: italic; }
ul { list-style: none; margin-bottom: 2.4rem; }
li {
  display: flex; align-items: baseline; gap: .8rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--line);
  animation: row .6s cubic-bezier(.2,.8,.2,1) both;
  animation-delay: calc(var(--i) * 70ms);
}
.leader { flex: 1; border-bottom: 1px dotted rgba(255,255,255,.18); translate: 0 -4px; }
strong { font-weight: 600; color: #fff; }
@keyframes row { from { opacity: 0; transform: translateX(-20px); } }
@media (max-width: 700px) {
  .tabs {
    flex-wrap: nowrap;
    justify-content: flex-start;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    margin-inline: -4vw;
    padding: .3rem 4vw .8rem;
    scrollbar-width: none;
    -webkit-mask-image: linear-gradient(90deg, transparent, #000 4vw, #000 calc(100% - 4vw), transparent);
  }
  .tabs::-webkit-scrollbar { display: none; }
  .tabs button { flex: none; scroll-snap-align: start; }
  h3 { font-size: 1.8rem; }
  li { font-size: .95rem; gap: .5rem; }
}
.fade-enter-active, .fade-leave-active { transition: opacity .3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
