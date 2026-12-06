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
  document.querySelectorAll<HTMLElement>('[data-count-up=""]').forEach(countUp)
}

/**
 * `v-count-up` counts the leading number of a figure up from zero (`100 %`, `12k+`). The
 * server renders the final value as the element's only text, so crawlers, screen readers and
 * visitors without JavaScript get the real figure. The count only runs for figures that start
 * below the fold, so nothing visible ever jumps back to zero, never for figures under 10 and
 * never with reduced motion.
 */
let countObserver: IntersectionObserver | undefined

interface Figure {
  final: string
  target: number
  render: (n: number) => string
}

function parseFigure(final: string): Figure | undefined {
  const match = /^(\D*)(\d+)(?:([.,])(\d+))?(.*)$/s.exec(final)
  if (!match) return
  const [, prefix = '', whole = '0', separator = '.', fraction = '', suffix = ''] = match
  return {
    final,
    target: Number(`${whole}.${fraction || 0}`),
    render: (n) => `${prefix}${n.toFixed(fraction.length).replace('.', separator)}${suffix}`,
  }
}

const figures = new WeakMap<Element, Figure>()

function animateCount(text: Text, { final, target, render }: Figure) {
  const start = performance.now()
  const tick = (now: number) => {
    const progress = Math.min((now - start) / 1400, 1)
    text.data = progress < 1 ? render(target * (1 - Math.pow(1 - progress, 4))) : final
    if (progress < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

/** First report in view: leave the figure alone. Below the fold: zero it, count on entry. */
function onCountEntries(entries: IntersectionObserverEntry[]) {
  for (const entry of entries) {
    const el = entry.target as HTMLElement
    const figure = figures.get(el)
    const text = el.firstChild
    if (!figure || !(text instanceof Text)) continue
    if (el.dataset.countUp === 'watch' && !entry.isIntersecting) {
      el.dataset.countUp = 'wait'
      text.data = figure.render(0)
      continue
    }
    if (!entry.isIntersecting) continue
    countObserver?.unobserve(el)
    if (el.dataset.countUp === 'wait') animateCount(text, figure)
    el.dataset.countUp = 'done'
  }
}

function countUp(el: HTMLElement) {
  if (el.dataset.countUp !== '') return
  const figure = parseFigure(el.textContent?.trim() ?? '')
  if (!figure || figure.target < 10 || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.dataset.countUp = 'done'
    return
  }
  figures.set(el, figure)
  el.dataset.countUp = 'watch'
  countObserver ??= new IntersectionObserver(onCountEntries)
  countObserver.observe(el)
}

const countUpDirective: Directive<HTMLElement> = {
  getSSRProps: () => ({ 'data-count-up': '' }),
  mounted: countUp,
  unmounted: (el) => countObserver?.unobserve(el),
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
  nuxtApp.vueApp.directive('count-up', countUpDirective)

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
