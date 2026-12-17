<script setup lang="ts">
import { wheelTasks, brand } from '~/data/site'

const n = wheelTasks.length
const seg = 360 / n
const rotation = ref(0)
const spinning = ref(false)
const result = ref<(typeof wheelTasks)[number] | null>(null)
const recent: number[] = []

const colors = ['#ff2d95', '#2a0f25', '#8b3dff', '#1a0a20']
const gradient = computed(() =>
  'conic-gradient(' +
  wheelTasks.map((_, i) => `${colors[i % colors.length]} ${i * seg}deg ${(i + 1) * seg}deg`).join(',') +
  ')'
)

// Never repeat any of the last few tasks, so every spin feels new.
function pickTask() {
  const avoid = recent.slice(-Math.min(4, n - 1))
  const options = wheelTasks.map((_, i) => i).filter((i) => !avoid.includes(i))
  const pick = options[Math.floor(Math.random() * options.length)]
  recent.push(pick)
  return pick
}

function spin() {
  if (spinning.value) return
  spinning.value = true
  result.value = null
  const pick = pickTask()
  const jitter = (Math.random() - 0.5) * seg * 0.6
  const target = 360 - (pick * seg + seg / 2) + jitter
  const current = ((rotation.value % 360) + 360) % 360
  const extraTurns = 5 + Math.floor(Math.random() * 4)
  rotation.value += 360 * extraTurns + ((target - current + 360) % 360)
  setTimeout(() => {
    spinning.value = false
    result.value = wheelTasks[pick]
  }, 5200)
}
</script>

<template>
  <section id="tasks" class="tasks">
    <div class="container grid">
      <div class="copy">
        <span v-reveal class="eyebrow">Tasks & obedience</span>
        <h2 v-reveal="100" class="h2">Spin for your <em>orders</em></h2>
        <p v-reveal="200" class="lead">
          A good sub never wonders what to do next. Spin the wheel for a taste, then let me set real tasks,
          deadlines and punishments in a 7-day or 30-day program. Proof required. Excuses ignored.
        </p>
      </div>

      <div v-reveal="150" class="play">
        <div class="wheel-wrap">
          <div class="pointer" />
          <div
            class="wheel"
            :style="{ background: gradient, transform: `rotate(${rotation}deg)` }"
          >
            <span
              v-for="(t, i) in wheelTasks"
              :key="t.text"
              class="slot"
              :style="{ transform: `rotate(${i * seg + seg / 2}deg)` }"
            ><i :style="{ transform: `rotate(${-(i * seg + seg / 2)}deg)` }">{{ t.icon }}</i></span>
          </div>
          <button class="hub" :disabled="spinning" @click="spin">{{ spinning ? '•••' : 'SPIN' }}</button>
        </div>

        <div class="result-slot">
          <Transition name="pop" mode="out-in">
            <div v-if="result" :key="result.text" class="result glass">
              <small>Your task</small>
              <strong><span>{{ result.icon }}</span> {{ result.text }}</strong>
              <div class="actions">
                <a :href="brand.telegram" target="_blank" rel="noopener" class="btn btn-primary">Send proof</a>
                <button class="btn btn-ghost" @click="spin">Spin again</button>
              </div>
            </div>
            <p v-else class="hint">{{ spinning ? 'Fate is deciding…' : 'Tap SPIN. No take-backs.' }}</p>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tasks { background: linear-gradient(180deg, transparent, rgba(139,61,255,.08), transparent); overflow: hidden; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2.5rem, 6vw, 6rem); align-items: center; }
.lead { color: var(--muted); font-size: 1.1rem; margin-top: 1.5rem; max-width: 48ch; }
.play { display: grid; justify-items: center; gap: 1.6rem; }

.wheel-wrap { position: relative; width: min(440px, 84vw); aspect-ratio: 1; }
.wheel {
  position: absolute; inset: 0;
  border-radius: 50%;
  border: 6px solid rgba(255,255,255,.08);
  box-shadow: 0 0 0 1px rgba(255,45,149,.4), 0 0 80px -10px rgba(255,45,149,.6), inset 0 0 60px rgba(0,0,0,.5);
  transition: transform 5.2s cubic-bezier(.12,.75,.1,1);
}
.slot { position: absolute; inset: 0; display: flex; justify-content: center; pointer-events: none; }
.slot i {
  font-style: normal;
  margin-top: 9%;
  height: fit-content;
  font-size: clamp(1.3rem, 5.5vw, 1.9rem);
  filter: drop-shadow(0 2px 4px rgba(0,0,0,.6));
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
  width: 28%; aspect-ratio: 1;
  border-radius: 50%;
  border: 2px solid rgba(255,255,255,.2);
  background: radial-gradient(circle at 35% 30%, #3a1430, #07040a);
  color: #fff;
  font: 700 clamp(.85rem, 3vw, 1rem) var(--sans);
  letter-spacing: .2em;
  cursor: pointer;
  box-shadow: 0 10px 30px rgba(0,0,0,.6);
  transition: transform .3s;
  animation: throb 2.4s ease-in-out infinite;
  -webkit-tap-highlight-color: transparent;
}
.hub:hover:not(:disabled) { transform: scale(1.06); }
.hub:disabled { cursor: wait; animation: none; }
@keyframes throb { 50% { box-shadow: 0 0 0 12px rgba(255,45,149,.15), 0 10px 30px rgba(0,0,0,.6); } }

.result-slot { width: 100%; max-width: 440px; min-height: 170px; display: grid; align-items: start; }
.hint { text-align: center; color: var(--muted); font-family: var(--serif); font-style: italic; font-size: 1.3rem; }
.result { display: grid; gap: .6rem; padding: 1.5rem; border-color: rgba(255,45,149,.5); text-align: center; }
.result small { letter-spacing: .3em; text-transform: uppercase; color: var(--rose); font-size: .7rem; }
.result strong { font-family: var(--serif); font-size: clamp(1.5rem, 5vw, 2rem); font-weight: 500; line-height: 1.15; }
.actions { display: flex; gap: .7rem; justify-content: center; flex-wrap: wrap; margin-top: .4rem; }
.actions .btn { padding: .8rem 1.3rem; }
.pop-enter-active { transition: all .6s cubic-bezier(.2,.9,.2,1.3); }
.pop-leave-active { transition: all .2s; }
.pop-enter-from { opacity: 0; transform: scale(.85) translateY(20px); }
.pop-leave-to { opacity: 0; }
@media (max-width: 860px) {
  .grid { grid-template-columns: 1fr; }
  .copy { text-align: center; }
  .lead { margin-inline: auto; }
}
</style>
