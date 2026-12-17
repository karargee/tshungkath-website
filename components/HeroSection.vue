<script setup lang="ts">
import { brand, heroImage, gallery } from '~/data/site'

const heroFile = heroImage || gallery[0] || ''
const heroSrc = heroFile ? `/gallery/${heroFile}` : null

const canvas = ref<HTMLCanvasElement | null>(null)
const hero = ref<HTMLElement | null>(null)
const letters = brand.name.split('')

onMounted(() => {
  const c = canvas.value!
  const ctx = c.getContext('2d')!
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  let w = 0, h = 0, dpr = 1
  let mx = -9999, my = -9999
  type P = { x: number; y: number; vx: number; vy: number; r: number; hue: number }
  let ps: P[] = []

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2)
    w = c.clientWidth; h = c.clientHeight
    c.width = w * dpr; c.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const n = Math.round(Math.min(110, (w * h) / 14000))
    ps = Array.from({ length: n }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.4,
      hue: Math.random() < 0.7 ? 330 : 270
    }))
  }

  const onMove = (e: PointerEvent) => {
    const r = c.getBoundingClientRect()
    mx = e.clientX - r.left; my = e.clientY - r.top
    if (hero.value) {
      hero.value.style.setProperty('--px', String((e.clientX / innerWidth - 0.5) * 2))
      hero.value.style.setProperty('--py', String((e.clientY / innerHeight - 0.5) * 2))
    }
  }

  let raf = 0
  const draw = () => {
    ctx.clearRect(0, 0, w, h)
    for (const p of ps) {
      const dx = p.x - mx, dy = p.y - my
      const d2 = dx * dx + dy * dy
      if (d2 < 22000) { p.vx += dx / d2 * 2.2; p.vy += dy / d2 * 2.2 }
      p.vx *= 0.985; p.vy *= 0.985
      p.vx += (Math.random() - 0.5) * 0.02; p.vy += (Math.random() - 0.5) * 0.02
      p.x += p.vx; p.y += p.vy
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0
    }
    for (let i = 0; i < ps.length; i++) {
      for (let j = i + 1; j < ps.length; j++) {
        const a = ps[i], b = ps[j]
        const d = Math.hypot(a.x - b.x, a.y - b.y)
        if (d < 120) {
          ctx.strokeStyle = `hsla(320, 100%, 70%, ${(1 - d / 120) * 0.18})`
          ctx.lineWidth = 0.6
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
        }
      }
    }
    for (const p of ps) {
      ctx.fillStyle = `hsla(${p.hue}, 100%, 72%, .9)`
      ctx.shadowColor = `hsla(${p.hue}, 100%, 60%, 1)`
      ctx.shadowBlur = 8
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill()
    }
    ctx.shadowBlur = 0
    if (!reduce) raf = requestAnimationFrame(draw)
  }

  resize(); draw()
  addEventListener('resize', resize)
  addEventListener('pointermove', onMove)
  onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    removeEventListener('resize', resize)
    removeEventListener('pointermove', onMove)
  })
})
</script>

<template>
  <section id="home" ref="hero" class="hero">
    <div v-if="heroSrc" class="photo" aria-hidden="true">
      <img :src="heroSrc" alt="" fetchpriority="high" />
    </div>
    <div class="blob b1" />
    <div class="blob b2" />
    <div class="blob b3" />
    <canvas ref="canvas" class="field" aria-hidden="true" />
    <div class="rings" aria-hidden="true"><i /><i /><i /></div>
    <div class="neon-float n1 is-visible" aria-hidden="true"><NeonArt name="heel" color="#ff4fa8" :delay="900" /></div>
    <div class="neon-float n2 is-visible" aria-hidden="true"><NeonArt name="lips" color="#c08bff" :delay="1500" /></div>

    <div class="container content">
      <span class="eyebrow intro" style="--d: .2s">Trans Mistress · Sissy Trainer · Your Obsession</span>
      <h1 class="title" :aria-label="brand.name">
        <span v-for="(ch, i) in letters" :key="i" class="ch" :style="{ '--i': i }" aria-hidden="true">{{ ch }}</span>
      </h1>
      <p class="tag intro" style="--d: 1.1s">{{ brand.tagline }}</p>
      <div class="cta intro" style="--d: 1.35s">
        <a href="#contact" class="btn btn-primary">Book a session <span class="arrow">→</span></a>
        <a href="#pricing" class="btn btn-ghost">View rates</a>
      </div>
    </div>

    <a href="#about" class="scroll" aria-label="Scroll down"><span /></a>
  </section>
</template>

<style scoped>
.hero {
  --px: 0; --py: 0;
  min-height: 100svh;
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: 7rem 0 5rem;
  text-align: center;
}
.field { position: absolute; inset: 0; width: 100%; height: 100%; }

.photo { position: absolute; inset: 0; overflow: hidden; }
.photo img {
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: center 25%;
  translate: calc(var(--px) * -14px) calc(var(--py) * -14px);
  animation: kenburns 24s ease-in-out infinite alternate, photoIn 2s ease-out both;
}
.photo::after {
  content: '';
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse at center, rgba(7,4,10,.35), rgba(7,4,10,.85) 75%),
    linear-gradient(180deg, rgba(7,4,10,.5), transparent 30%, transparent 60%, var(--bg));
}
@keyframes kenburns { from { transform: scale(1.05); } to { transform: scale(1.18) translate(-2%, -2%); } }
@keyframes photoIn { from { opacity: 0; filter: blur(10px); } }

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: .55;
  will-change: transform;
}
.b1 { width: 46vw; height: 46vw; background: var(--pink); top: -12%; left: -10%;
  animation: float1 18s ease-in-out infinite;
  translate: calc(var(--px) * -30px) calc(var(--py) * -30px); }
.b2 { width: 40vw; height: 40vw; background: var(--violet); bottom: -18%; right: -8%;
  animation: float2 22s ease-in-out infinite;
  translate: calc(var(--px) * 40px) calc(var(--py) * 40px); }
.b3 { width: 22vw; height: 22vw; background: var(--gold); top: 40%; left: 55%; opacity: .18;
  animation: float1 26s ease-in-out infinite reverse; }
@keyframes float1 { 50% { transform: translate(8vw, 10vh) scale(1.15) rotate(30deg); border-radius: 40% 60% 55% 45%; } }
@keyframes float2 { 50% { transform: translate(-10vw, -8vh) scale(.9) rotate(-40deg); border-radius: 60% 40% 45% 55%; } }

.neon-float {
  position: absolute;
  z-index: 1;
  width: clamp(110px, 18vw, 240px);
  aspect-ratio: 1;
  opacity: .55;
  pointer-events: none;
}
.n1 { left: 6%; bottom: 14%; rotate: -14deg; animation: hover1 9s ease-in-out infinite;
  translate: calc(var(--px) * -24px) calc(var(--py) * -24px); }
.n2 { right: 7%; top: 16%; rotate: 12deg; animation: hover1 11s ease-in-out infinite reverse;
  translate: calc(var(--px) * 30px) calc(var(--py) * 30px); }
@keyframes hover1 { 50% { transform: translateY(-18px) rotate(4deg); } }
@media (max-width: 700px) {
  .n1 { left: -4%; bottom: 8%; width: 120px; opacity: .4; }
  .n2 { right: -2%; top: 11%; width: 110px; opacity: .4; }
}
.rings { position: absolute; inset: 0; display: grid; place-items: center; pointer-events: none; }
.rings i {
  position: absolute;
  width: 60vmin; aspect-ratio: 1;
  border: 1px solid rgba(255,122,184,.12);
  border-radius: 50%;
  animation: ripple 9s linear infinite;
}
.rings i:nth-child(2) { animation-delay: -3s; }
.rings i:nth-child(3) { animation-delay: -6s; }
@keyframes ripple { from { transform: scale(.4); opacity: 0; } 30% { opacity: 1; } to { transform: scale(2.2); opacity: 0; } }

.content {
  position: relative;
  z-index: 2;
  translate: calc(var(--px) * 10px) calc(var(--py) * 10px);
  transition: translate .3s ease-out;
}
.title {
  font-family: var(--serif);
  font-weight: 700;
  font-size: clamp(3.6rem, 13vw, 10.5rem);
  line-height: .95;
  letter-spacing: -0.03em;
  perspective: 800px;
}
.ch {
  display: inline-block;
  background: linear-gradient(180deg, #fff 30%, var(--rose));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: drop 1.1s cubic-bezier(.2,.9,.2,1) both, breathe 6s ease-in-out infinite;
  animation-delay: calc(.35s + var(--i) * 55ms), calc(1.8s + var(--i) * 120ms);
  transform-origin: 50% 100%;
  filter: drop-shadow(0 0 30px rgba(255,45,149,.35));
}
@keyframes drop {
  from { opacity: 0; transform: translateY(80px) rotateX(-90deg); filter: blur(12px); }
}
@keyframes breathe { 50% { transform: translateY(-6px); } }

.intro { animation: up 1s cubic-bezier(.2,.8,.2,1) both; animation-delay: var(--d); }
@keyframes up { from { opacity: 0; transform: translateY(24px); } }

.tag {
  font-family: var(--serif);
  font-style: italic;
  font-size: clamp(1.2rem, 2.4vw, 1.7rem);
  color: var(--muted);
  margin: 1.2rem 0 2.6rem;
}
.cta { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
.arrow { transition: transform .3s; }
.btn:hover .arrow { transform: translateX(5px); }

.scroll {
  position: absolute;
  bottom: 2rem; left: 50%;
  translate: -50% 0;
  width: 26px; height: 42px;
  border: 1px solid rgba(255,255,255,.35);
  border-radius: 20px;
  z-index: 2;
}
.scroll span {
  position: absolute;
  left: 50%; top: 8px;
  width: 3px; height: 8px;
  margin-left: -1.5px;
  border-radius: 2px;
  background: var(--rose);
  animation: wheel 1.8s ease-in-out infinite;
}
@keyframes wheel { 60% { transform: translateY(14px); opacity: 0; } 61% { transform: none; opacity: 0; } }
</style>
