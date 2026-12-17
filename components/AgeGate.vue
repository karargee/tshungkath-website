<script setup lang="ts">
const open = ref(false)
const leaving = ref(false)

onMounted(() => {
  if (localStorage.getItem('age-ok') !== '1') {
    open.value = true
    document.body.classList.add('locked')
  }
})

function enter() {
  localStorage.setItem('age-ok', '1')
  leaving.value = true
  document.body.classList.remove('locked')
  setTimeout(() => (open.value = false), 900)
}

function leave() {
  window.location.href = 'https://www.google.com'
}
</script>

<template>
  <div v-if="open" class="gate" :class="{ leaving }">
    <div class="gate-card">
      <span class="eyebrow">Adults only</span>
      <h2 class="h2">You must be <em>18+</em></h2>
      <p>This site contains adult themes. By entering you confirm you are of legal age where you live.</p>
      <div class="row">
        <button class="btn btn-primary" @click="enter">I am 18 or older</button>
        <button class="btn btn-ghost" @click="leave">Leave</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gate {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 1.5rem;
  background: radial-gradient(circle at 50% 40%, rgba(139,61,255,.25), transparent 60%), rgba(7,4,10,.96);
  backdrop-filter: blur(20px);
  transition: clip-path .9s cubic-bezier(.77,0,.18,1);
  clip-path: circle(150% at 50% 50%);
}
.gate.leaving { clip-path: circle(0% at 50% 50%); }
.gate-card { max-width: 520px; text-align: center; animation: pop 1s cubic-bezier(.2,.8,.2,1) both; }
.gate-card p { color: var(--muted); margin: 1.2rem 0 2rem; }
.row { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
@keyframes pop { from { opacity: 0; transform: translateY(30px) scale(.95); } }
</style>
