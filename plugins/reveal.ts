// v-reveal: fades/slides elements in when they scroll into view.
// Usage: v-reveal or v-reveal="200" (delay in ms)
export default defineNuxtPlugin((nuxtApp) => {
  let io: IntersectionObserver | null = null

  const getIO = () => {
    if (!io) {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add('is-visible')
              io!.unobserve(e.target)
            }
          }
        },
        { threshold: 0, rootMargin: '0px 0px -30px 0px' }
      )
    }
    return io
  }

  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: () => ({ class: 'reveal' }),
    mounted(el: HTMLElement, binding) {
      el.classList.add('reveal')
      if (binding.value) el.style.transitionDelay = `${binding.value}ms`
      if (!('IntersectionObserver' in window)) { el.classList.add('is-visible'); return }
      getIO().observe(el)
      // safety net: never leave content hidden
      setTimeout(() => {
        if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-visible')
      }, 1500)
    },
    unmounted(el: HTMLElement) {
      io?.unobserve(el)
    }
  })
})
