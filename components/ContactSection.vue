<script setup lang="ts">
import { brand, pricing } from '~/data/site'

const form = reactive({ name: '', email: '', service: '', date: '', message: '' })
const sent = ref(false)

// No server needed: opens the visitor's email app with the request filled in.
function submit() {
  const subject = `Session request — ${form.service || 'General inquiry'}`
  const body = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Service: ${form.service || '—'}`,
    `Preferred date: ${form.date || '—'}`,
    '',
    form.message
  ].join('\n')
  window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  sent.value = true
}
</script>

<template>
  <section id="contact" class="contact">
    <div class="container grid">
      <div>
        <span v-reveal class="eyebrow">Booking</span>
        <h2 v-reveal="100" class="h2">Let's <em>begin</em>.</h2>
        <p v-reveal="200" class="lead">
          Tell me what you're looking for. Every request is read personally and handled with complete discretion.
        </p>
        <div v-reveal="300" class="info">
          <a :href="brand.telegram" target="_blank" rel="noopener" class="tgl">✈ Telegram {{ brand.telegramHandle }} — fastest reply</a>
          <a :href="`mailto:${brand.email}`">✉ {{ brand.email }}</a>
          <span>🌍 Online sessions worldwide</span>
        </div>
        <div v-reveal="400" class="socials">
          <a v-for="s in brand.socials" :key="s.href" :href="s.href" target="_blank" rel="noopener">{{ s.label }}</a>
        </div>
      </div>

      <form v-reveal="200" class="glass" @submit.prevent="submit">
        <div class="two">
          <input v-model="form.name" required placeholder="Your name" autocomplete="name" />
          <input v-model="form.email" required type="email" placeholder="Your email" autocomplete="email" />
        </div>
        <div class="two">
          <select v-model="form.service">
            <option value="">General inquiry</option>
            <option v-for="p in pricing" :key="p.title" :value="p.title">{{ p.title }}</option>
          </select>
          <input v-model="form.date" type="date" aria-label="Preferred date" />
        </div>
        <textarea v-model="form.message" required rows="5" placeholder="Your message, interests and limits" />
        <label class="check">
          <input type="checkbox" required /> <span>I confirm I am 18 or older.</span>
        </label>
        <button class="btn btn-primary" type="submit">Send request →</button>
        <Transition name="fade">
          <p v-if="sent" class="sent">Your email app should open now. If it didn't, write to {{ brand.email }}.</p>
        </Transition>
      </form>
    </div>
  </section>
</template>

<style scoped>
.contact { overflow: hidden; }
.contact::before {
  content: '';
  position: absolute;
  width: 60vw; height: 60vw;
  right: -20vw; top: 10%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(139,61,255,.22), transparent 60%);
  animation: pulse 8s ease-in-out infinite;
  pointer-events: none;
}
@keyframes pulse { 50% { transform: scale(1.2); opacity: .6; } }
.grid { position: relative; display: grid; grid-template-columns: 1fr 1.15fr; gap: clamp(3rem, 6vw, 6rem); align-items: start; }
.lead { color: var(--muted); font-size: 1.1rem; margin: 1.5rem 0 2rem; max-width: 44ch; }
.info { display: grid; gap: .7rem; margin-bottom: 2rem; }
.info a:hover { color: var(--rose); }
.tgl { color: #6fd0ff; font-weight: 600; }
.socials { display: flex; gap: .7rem; flex-wrap: wrap; }
.socials a {
  padding: .6rem 1.2rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: .85rem;
  transition: all .3s;
}
.socials a:hover { border-color: var(--pink); background: rgba(255,45,149,.1); transform: translateY(-2px); }
form { display: grid; gap: 1rem; padding: clamp(1.6rem, 4vw, 2.6rem); }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
textarea { resize: vertical; }
.check { display: flex; align-items: center; gap: .7rem; font-size: .9rem; color: var(--muted); }
.check input { width: 18px; height: 18px; accent-color: var(--pink); }
form .btn { justify-self: start; }
.sent { color: var(--rose); font-size: .9rem; }
.fade-enter-active { transition: opacity .4s; }
.fade-enter-from { opacity: 0; }
@media (max-width: 860px) { .grid { grid-template-columns: 1fr; } }
@media (max-width: 520px) { .two { grid-template-columns: 1fr; } }
</style>
