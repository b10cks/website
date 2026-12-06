import type { Directive } from 'vue'

/**
 * Scroll reveal and pointer spotlight. Both work on server-rendered markup without hydrating the
 * component that owns it, so sections can use `hydrate-never` or hydrate late.
 *
 * `v-reveal` renders `data-reveal="out"`; one shared observer flips it to `"in"` the first time
 * the element scrolls into view. Elements the client never mounts are picked up from the DOM
 * after hydration and after every page change. Styling lives in main.css (`.reveal-item`).
 */
let revealObserver: IntersectionObserver | undefined

function reveal(el: HTMLElement) {
  if (el.dataset.reveal === 'in') return
  el.dataset.reveal = 'out'
  revealObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const target = entry.target as HTMLElement
        target.dataset.reveal = 'in'
        revealObserver?.unobserve(target)
      }
    },
    { rootMargin: '0px 0px -10% 0px' }
  )
  revealObserver.observe(el)
}

const revealDirective: Directive<HTMLElement> = {
  getSSRProps: () => ({ 'data-reveal': 'out' }),
  mounted: reveal,
  unmounted: (el) => revealObserver?.unobserve(el),
}

function revealServerRendered() {
  document.querySelectorAll<HTMLElement>('[data-reveal="out"]').forEach(reveal)
}

/**
 * `.spotlight` cards get `--spot-x` / `--spot-y` from one delegated pointer listener, written at
 * most once per frame.
 */
function trackSpotlight() {
  let frame = 0
  window.addEventListener(
    'pointermove',
    (event: PointerEvent) => {
      const card =
        event.target instanceof Element ? event.target.closest<HTMLElement>('.spotlight') : null
      if (!card) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect()
        card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
        card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
      })
    },
    { passive: true }
  )
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', revealDirective)

  if (import.meta.client) {
    nuxtApp.hook('app:mounted', () => {
      revealServerRendered()
      trackSpotlight()
    })
    nuxtApp.hook('page:finish', () => {
      requestAnimationFrame(revealServerRendered)
    })
  }
})
