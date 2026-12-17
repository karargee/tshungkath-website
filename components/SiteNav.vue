<script setup lang="ts">
import { brand } from '~/data/site'

const links = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#tasks', label: 'Tasks' },
  { href: '#rules', label: 'Rules' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' }
]

const scrolled = ref(false)
const open = ref(false)
const progress = ref(0)

watch(open, (v) => document.body.classList.toggle('locked', v))

onMounted(() => {
  const onScroll = () => {
    scrolled.value = scrollY > 30
    const max = document.documentElement.scrollHeight - innerHeight
    progress.value = max > 0 ? scrollY / max : 0
  }
  onScroll()
  addEventListener('scroll', onScroll, { passive: true })
  onBeforeUnmount(() => removeEventListener('scroll', onScroll))
})
</script>

<template>
  <header class="nav" :class="{ scrolled, open }">
    <div class="container bar">
      <a href="#home" class="logo" @click="open = false">{{ brand.name }}</a>
      <nav>
        <a v-for="(l, i) in links" :key="l.href" :href="l.href" :style="{ '--i': i }" @click="open = false">
          {{ l.label }}
        </a>
        <a href="#contact" class="btn btn-primary book" @click="open = false">Book now</a>
      </nav>
      <button class="burger" :aria-expanded="open" aria-label="Menu" @click="open = !open">
        <span /><span />
      </button>
    </div>
    <div class="progress" :style="{ transform: `scaleX(${progress})` }" />
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  transition: background .5s, backdrop-filter .5s, padding .5s;
  padding: 1.4rem 0;
}
.nav::before {
  content: '';
  position: absolute; inset: 0;
  z-index: -1;
  background: rgba(7,4,10,.72);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  opacity: 0;
  transition: opacity .5s;
}
.nav.scrolled { padding: .8rem 0; }
.nav.scrolled::before { opacity: 1; }
.bar { display: flex; align-items: center; justify-content: space-between; }
.logo { position: relative; z-index: 2; }
.logo {
  font-family: var(--serif);
  font-size: 1.7rem;
  font-weight: 700;
  background: linear-gradient(90deg, #fff, var(--rose), var(--gold), #fff);
  background-size: 300% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shimmer 7s linear infinite;
}
@keyframes shimmer { to { background-position: -300% 0; } }
nav { display: flex; align-items: center; gap: 2rem; }
nav a:not(.btn) {
  position: relative;
  font-size: .82rem;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: var(--muted);
  transition: color .3s;
}
nav a:not(.btn)::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: -6px;
  height: 1px;
  background: var(--pink);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform .4s cubic-bezier(.2,.8,.2,1);
}
nav a:not(.btn):hover { color: #fff; }
nav a:not(.btn):hover::after { transform: scaleX(1); transform-origin: left; }
.book { padding: .75rem 1.4rem; }
.progress {
  position: absolute; left: 0; right: 0; bottom: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--pink), var(--violet));
  transform-origin: left;
}
.burger { display: none; background: none; border: 0; width: 36px; height: 36px; cursor: pointer; position: relative; z-index: 2; }
.burger span { position: absolute; left: 6px; right: 6px; height: 2px; background: #fff; transition: transform .4s; }
.burger span:first-child { top: 13px; }
.burger span:last-child { top: 21px; }
.open .burger span:first-child { transform: translateY(4px) rotate(45deg); }
.open .burger span:last-child { transform: translateY(-4px) rotate(-45deg); }

@media (max-width: 860px) {
  .burger { display: block; }
  nav {
    position: fixed;
    inset: 0;
    flex-direction: column;
    justify-content: center;
    gap: 1.8rem;
    background: rgba(7,4,10,.97);
    clip-path: circle(0% at calc(100% - 40px) 40px);
    transition: clip-path .8s cubic-bezier(.77,0,.18,1);
  }
  .open nav { clip-path: circle(150% at calc(100% - 40px) 40px); }
  nav a:not(.btn) {
    font-family: var(--serif);
    font-size: 2.2rem;
    letter-spacing: 0;
    text-transform: none;
    color: #fff;
    opacity: 0;
    transform: translateY(20px);
    transition: opacity .5s, transform .5s;
    transition-delay: calc(var(--i) * 70ms);
  }
  .open nav a:not(.btn) { opacity: 1; transform: none; transition-delay: calc(.25s + var(--i) * 70ms); }
}
</style>
