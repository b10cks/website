import type { Directive } from 'vue'

/**
 * `v-reveal`: marks an element `data-reveal="out"` and flips it to `"in"` the first time it
 * scrolls into view. Styling lives in main.css (`.reveal-item`, staggered by `--i`).
 */
const reveal: Directive<HTMLElement> = {
  getSSRProps: () => ({ 'data-reveal': 'out' }),
  mounted(el) {
    el.dataset.reveal = 'out'
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        el.dataset.reveal = 'in'
        observer.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px' }
    )
    observer.observe(el)
    revealObservers.set(el, observer)
  },
  unmounted(el) {
    revealObservers.get(el)?.disconnect()
    revealObservers.delete(el)
  },
}

const revealObservers = new WeakMap<HTMLElement, IntersectionObserver>()

/** `v-spotlight`: feeds the pointer position into `--spot-x` / `--spot-y` for `.spotlight`. */
const spotlight: Directive<HTMLElement> = {
  getSSRProps: () => ({}),
  mounted(el) {
    let frame = 0
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
        el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
      })
    }
    el.addEventListener('pointermove', onMove, { passive: true })
    spotlightHandlers.set(el, onMove)
  },
  unmounted(el) {
    const handler = spotlightHandlers.get(el)
    if (handler) el.removeEventListener('pointermove', handler)
    spotlightHandlers.delete(el)
  },
}

const spotlightHandlers = new WeakMap<HTMLElement, (event: PointerEvent) => void>()

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', reveal)
  nuxtApp.vueApp.directive('spotlight', spotlight)
})
