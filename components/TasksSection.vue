<script setup lang="ts">
import { wheelTasks, brand } from '~/data/site'

const n = wheelTasks.length
const seg = 360 / n
const rotation = ref(0)
const spinning = ref(false)
const result = ref<string | null>(null)

const colors = ['#ff2d95', '#2a0f25', '#8b3dff', '#1a0a20']
const gradient = computed(() =>
  'conic-gradient(' +
  wheelTasks.map((_, i) => `${colors[i % colors.length]} ${i * seg}deg ${(i + 1) * seg}deg`).join(',') +
  ')'
)

function spin() {
  if (spinning.value) return
  spinning.value = true
  result.value = null
  const pick = Math.floor(Math.random() * n)
  // pointer sits at the top; land in the middle of the picked slice
  const target = 360 - (pick * seg + seg / 2)
  const current = rotation.value % 360
  rotation.value += 360 * 6 + ((target - current + 360) % 360)
  setTimeout(() => {
    spinning.value = false
    result.value = wheelTasks[pick]
  }, 5200)
}
</script>

<template>
  <section id="tasks" class="tasks">
    <div class="container grid">
      <div>
        <span v-reveal class="eyebrow">Tasks & obedience</span>
        <h2 v-reveal="100" class="h2">Spin for your <em>orders</em></h2>
        <p v-reveal="200" class="lead">
          A good sub never wonders what to do next. Spin the wheel for a taste, then let me set real tasks,
          deadlines and punishments in a 7-day or 30-day program. Proof required. Excuses ignored.
        </p>
        <Transition name="pop">
          <div v-if="result" class="result glass">
            <small>Your task</small>
            <strong>{{ result }}</strong>
            <a :href="brand.telegram" target="_blank" rel="noopener" class="btn btn-primary">Send proof on Telegram</a>
          </div>
        </Transition>
      </div>

      <div v-reveal="150" class="wheel-wrap">
        <div class="pointer" />
        <div
          class="wheel"
          :class="{ spinning }"
          :style="{ background: gradient, transform: `rotate(${rotation}deg)` }"
        >
          <span
            v-for="(t, i) in wheelTasks"
            :key="t"
            class="label"
            :style="{ transform: `rotate(${i * seg + seg / 2}deg)` }"
          ><b>{{ t }}</b></span>
        </div>
        <button class="hub" :disabled="spinning" @click="spin">{{ spinning ? '…' : 'SPIN' }}</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tasks { background: linear-gradient(180deg, transparent, rgba(139,61,255,.08), transparent); overflow: hidden; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(3rem, 6vw, 6rem); align-items: center; }
.lead { color: var(--muted); font-size: 1.1rem; margin: 1.5rem 0 2rem; max-width: 48ch; }
.result { display: grid; gap: .6rem; padding: 1.6rem; max-width: 420px; border-color: rgba(255,45,149,.5); }
.result small { letter-spacing: .3em; text-transform: uppercase; color: var(--rose); font-size: .7rem; }
.result strong { font-family: var(--serif); font-size: 2rem; font-weight: 500; line-height: 1.1; }
.result .btn { justify-self: start; margin-top: .6rem; }

.wheel-wrap { position: relative; width: min(460px, 86vw); aspect-ratio: 1; justify-self: center; }
.wheel {
  position: absolute; inset: 0;
  border-radius: 50%;
  border: 6px solid rgba(255,255,255,.08);
  box-shadow: 0 0 0 1px rgba(255,45,149,.4), 0 0 80px -10px rgba(255,45,149,.6), inset 0 0 60px rgba(0,0,0,.5);
  transition: transform 5.2s cubic-bezier(.12,.75,.1,1);
}
.label {
  position: absolute; inset: 0;
  display: flex; justify-content: center;
}
.label b {
  margin-top: 8%;
  writing-mode: vertical-rl;
  font: 600 clamp(.62rem, 1.6vw, .8rem) var(--sans);
  letter-spacing: .04em;
  color: #fff;
  text-shadow: 0 1px 4px rgba(0,0,0,.6);
  max-height: 36%;
}
.pointer {
  position: absolute; top: -14px; left: 50%;
  translate: -50% 0;
  z-index: 3;
  width: 0; height: 0;
  border-left: 16px solid transparent;
  border-right: 16px solid transparent;
  border-top: 30px solid var(--gold);
  filter: drop-shadow(0 4px 10px rgba(232,194,122,.6));
}
.hub {
  position: absolute; top: 50%; left: 50%;
  translate: -50% -50%;
  z-index: 2;
  width: 26%; aspect-ratio: 1;
  border-radius: 50%;
  border: 2px solid rgba(255,255,255,.2);
  background: radial-gradient(circle at 35% 30%, #3a1430, #07040a);
  color: #fff;
  font: 700 1rem var(--sans);
  letter-spacing: .2em;
  cursor: pointer;
  box-shadow: 0 10px 30px rgba(0,0,0,.6);
  transition: transform .3s;
  animation: throb 2.4s ease-in-out infinite;
}
.hub:hover:not(:disabled) { transform: scale(1.06); }
.hub:disabled { cursor: wait; animation: none; }
@keyframes throb { 50% { box-shadow: 0 0 0 12px rgba(255,45,149,.15), 0 10px 30px rgba(0,0,0,.6); } }
.pop-enter-active { transition: all .6s cubic-bezier(.2,.9,.2,1.3); }
.pop-enter-from { opacity: 0; transform: scale(.85) translateY(20px); }
@media (max-width: 860px) { .grid { grid-template-columns: 1fr; } }
</style>
