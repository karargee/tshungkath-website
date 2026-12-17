<script setup lang="ts">
import { wheels, brand } from '~/data/site'

type Item = { icon: string; text: string; forfeit?: number }

const mode = ref(0)
const wheel = computed(() => wheels[mode.value])
const items = computed(() => wheel.value.items as readonly Item[])
const n = computed(() => items.value.length)
const seg = computed(() => 360 / n.value)

const rotation = ref(0)
const spinning = ref(false)
const result = ref<Item | null>(null)
const refused = ref(false)
const recent: Record<string, number[]> = {}

const gradient = computed(() => {
  const c = wheel.value.colors
  return 'conic-gradient(' +
    items.value.map((_, i) => `${c[i % c.length]} ${i * seg.value}deg ${(i + 1) * seg.value}deg`).join(',') + ')'
})

function setMode(i: number) {
  if (spinning.value || i === mode.value) return
  mode.value = i
  result.value = null
  refused.value = false
}

// Never repeat one of the last few results on the same wheel.
function pick() {
  const key = wheel.value.key
  const hist = (recent[key] ||= [])
  const avoid = hist.slice(-Math.min(5, n.value - 1))
  const options = items.value.map((_, i) => i).filter((i) => !avoid.includes(i))
  const p = options[Math.floor(Math.random() * options.length)]
  hist.push(p)
  return p
}

function spin() {
  if (spinning.value) return
  spinning.value = true
  result.value = null
  refused.value = false
  const p = pick()
  const jitter = (Math.random() - 0.5) * seg.value * 0.6
  const target = 360 - (p * seg.value + seg.value / 2) + jitter
  const current = ((rotation.value % 360) + 360) % 360
  rotation.value += 360 * (5 + Math.floor(Math.random() * 4)) + ((target - current + 360) % 360)
  setTimeout(() => {
    spinning.value = false
    result.value = items.value[p]
  }, 5200)
}

const label = computed(() => ({ tasks: 'Your task', tribute: 'Your tribute', punish: 'Your punishment', confess: 'Confess to me' } as Record<string, string>)[wheel.value.key])
</script>

<template>
  <section id="tasks" class="tasks">
    <div class="container grid">
      <div class="copy">
        <span v-reveal class="eyebrow">Tasks · Tributes · Punishments · Confessions</span>
        <h2 v-reveal="100" class="h2">Spin for your <em>orders</em></h2>
        <p v-reveal="200" class="lead">
          Pick a wheel and spin. Whatever it lands on is yours: do it and send proof, or refuse and pay the
          forfeit. No re-spins to dodge a task. Good subs obey. Bad subs pay.
        </p>
        <ul v-reveal="300" class="how">
          <li><b>1</b> Choose Tasks, Tribute, Punishment or Confess</li>
          <li><b>2</b> Spin. You have 24 hours</li>
          <li><b>3</b> Send proof or your confession on Telegram, or pay the forfeit</li>
        </ul>
      </div>

      <div v-reveal="150" class="play">
        <div class="modes" role="tablist">
          <button
            v-for="(w, i) in wheels"
            :key="w.key"
            role="tab"
            :aria-selected="mode === i"
            :class="{ on: mode === i }"
            :disabled="spinning"
            @click="setMode(i)"
          >{{ w.icon }} {{ w.label }}</button>
        </div>

        <div class="wheel-wrap">
          <div class="pointer" />
          <div class="wheel" :style="{ background: gradient, transform: `rotate(${rotation}deg)` }">
            <span
              v-for="(t, i) in items"
              :key="wheel.key + i"
              class="slot"
              :style="{ transform: `rotate(${i * seg + seg / 2}deg)` }"
            ><i :style="{ transform: `rotate(${-(i * seg + seg / 2)}deg)` }">{{ t.icon }}</i></span>
          </div>
          <button class="hub" :disabled="spinning" @click="spin">{{ spinning ? '•••' : 'SPIN' }}</button>
        </div>

        <div class="result-slot">
          <Transition name="pop" mode="out-in">
            <div v-if="result" :key="result.text + refused" class="result glass" :class="{ refused }">
              <small>{{ refused ? 'Forfeit due' : label }}</small>
              <strong><span>{{ result.icon }}</span> {{ result.text }}</strong>

              <template v-if="!refused">
                <p v-if="result.forfeit" class="forfeit">
                  Refuse it? Forfeit: <b>${{ result.forfeit }}</b> tribute
                </p>
                <div class="actions">
                  <a :href="brand.telegram" target="_blank" rel="noopener" class="btn btn-primary">
                    {{ ({ tribute: 'Send tribute', confess: 'Send confession' } as Record<string, string>)[wheel.key] || 'Accept · send proof' }}
                  </a>
                  <button v-if="result.forfeit" class="btn btn-ghost danger" @click="refused = true">
                    Refuse · pay ${{ result.forfeit }}
                  </button>
                </div>
              </template>

              <template v-else>
                <p class="forfeit big">Pay <b>${{ result.forfeit }}</b> to your Goddess</p>
                <p class="note">Too weak for the task? Then your wallet does it for you. Message me and I'll tell you where to send it.</p>
                <div class="actions">
                  <a :href="brand.telegram" target="_blank" rel="noopener" class="btn btn-primary">Pay forfeit on Telegram</a>
                  <button class="btn btn-ghost" @click="refused = false">I'll do the task</button>
                </div>
              </template>

              <button class="again" :disabled="spinning" @click="spin">↻ Spin again</button>
            </div>
            <p v-else class="hint">{{ spinning ? 'Fate is deciding…' : 'Tap SPIN. No take-backs.' }}</p>
          </Transition>
        </div>
        <p class="fine">18+ consensual play. All tributes and forfeits are voluntary.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tasks { background: linear-gradient(180deg, transparent, rgba(139,61,255,.08), transparent); overflow: hidden; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2.5rem, 6vw, 6rem); align-items: center; }
.lead { color: var(--muted); font-size: 1.1rem; margin-top: 1.5rem; max-width: 48ch; }
.how { list-style: none; display: grid; gap: .8rem; margin-top: 1.8rem; }
.how li { display: flex; align-items: center; gap: .8rem; }
.how b {
  display: grid; place-items: center;
  width: 30px; height: 30px; flex: none;
  border-radius: 50%;
  font: 600 .85rem var(--sans);
  background: linear-gradient(135deg, var(--pink), var(--violet));
}
.play { display: grid; justify-items: center; gap: 1.4rem; }

.modes { display: flex; gap: .5rem; flex-wrap: wrap; justify-content: center; }
.modes button {
  font: 600 .78rem var(--sans);
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--muted);
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: .7rem 1.1rem;
  cursor: pointer;
  transition: all .35s;
}
.modes button.on {
  color: #fff;
  border-color: transparent;
  background: linear-gradient(120deg, var(--pink), var(--violet));
  box-shadow: 0 8px 30px -8px rgba(255,45,149,.7);
}
.modes button:disabled { cursor: wait; }

.wheel-wrap { position: relative; width: min(440px, 84vw); aspect-ratio: 1; }
.wheel {
  position: absolute; inset: 0;
  border-radius: 50%;
  border: 6px solid rgba(255,255,255,.08);
  box-shadow: 0 0 0 1px rgba(255,45,149,.4), 0 0 80px -10px rgba(255,45,149,.6), inset 0 0 60px rgba(0,0,0,.5);
  transition: transform 5.2s cubic-bezier(.12,.75,.1,1), background .6s;
}
.slot { position: absolute; inset: 0; display: flex; justify-content: center; pointer-events: none; }
.slot i {
  font-style: normal;
  margin-top: 8%;
  height: fit-content;
  font-size: clamp(1.1rem, 5vw, 1.7rem);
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

.result-slot { width: 100%; max-width: 460px; min-height: 190px; display: grid; align-items: start; }
.hint { text-align: center; color: var(--muted); font-family: var(--serif); font-style: italic; font-size: 1.3rem; }
.result { display: grid; gap: .7rem; padding: 1.5rem; border-color: rgba(255,45,149,.5); text-align: center; }
.result.refused { border-color: rgba(255,45,85,.8); background: linear-gradient(160deg, rgba(255,45,85,.14), rgba(255,255,255,.02)); animation: shake .5s; }
@keyframes shake { 20%, 60% { transform: translateX(-6px); } 40%, 80% { transform: translateX(6px); } }
.result small { letter-spacing: .3em; text-transform: uppercase; color: var(--rose); font-size: .7rem; }
.result strong { font-family: var(--serif); font-size: clamp(1.4rem, 5vw, 1.9rem); font-weight: 500; line-height: 1.15; }
.forfeit { color: var(--muted); font-size: .95rem; }
.forfeit b { color: var(--gold); font-size: 1.1rem; }
.forfeit.big { font-family: var(--serif); font-size: 1.6rem; color: #fff; }
.forfeit.big b { font-size: 2rem; }
.note { color: var(--muted); font-size: .9rem; }
.actions { display: flex; gap: .6rem; justify-content: center; flex-wrap: wrap; margin-top: .2rem; }
.actions .btn { padding: .8rem 1.2rem; font-size: .72rem; }
.danger { border-color: rgba(255,45,85,.6); color: #ff7a93; }
.danger:hover { border-color: #ff2d55; color: #fff; background: rgba(255,45,85,.2); }
.again {
  justify-self: center;
  margin-top: .3rem;
  background: none;
  border: 0;
  color: var(--muted);
  font: 500 .85rem var(--sans);
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 4px;
}
.again:hover { color: #fff; }
.fine { font-size: .75rem; color: rgba(255,255,255,.4); text-align: center; }
.pop-enter-active { transition: all .6s cubic-bezier(.2,.9,.2,1.3); }
.pop-leave-active { transition: all .2s; }
.pop-enter-from { opacity: 0; transform: scale(.85) translateY(20px); }
.pop-leave-to { opacity: 0; }
@media (max-width: 860px) {
  .grid { grid-template-columns: 1fr; }
  .copy { text-align: center; }
  .lead { margin-inline: auto; }
  .how { justify-content: center; text-align: left; }
  .modes { display: grid; grid-template-columns: 1fr 1fr; width: 100%; max-width: 420px; }
  .modes button { padding: .75rem .5rem; }
}
</style>
