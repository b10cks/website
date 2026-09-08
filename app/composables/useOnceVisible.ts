export function useOnceVisible(options?: IntersectionObserverInit) {
  const elRef = ref<HTMLElement | null>(null)
  const isVisible = ref(true) // SSR-safe: start visible to avoid flash on server render
  let observer: IntersectionObserver | null = null
  let cleanupTransition: (() => void) | null = null

  const setupObserver = (el: HTMLElement) => {
    if (el.getBoundingClientRect().top >= window.innerHeight) {
      isVisible.value = false
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          isVisible.value = true
          observer?.disconnect()
          observer = null
        }
      },
      /*
       * threshold 0, not a ratio: a section taller than ~7 viewports can never get 15% of itself
       * on screen at once, so a ratio threshold leaves it stuck at opacity 0 forever. Firing on
       * any intersection, pulled up by a bottom rootMargin so the reveal starts once the element
       * is genuinely entering rather than the instant its first pixel appears.
       */
      { threshold: 0, rootMargin: '0px 0px -12% 0px', ...options }
    )
    observer.observe(el)
  }

  onMounted(() => {
    const el = elRef.value
    if (!el) return

    // Defer setup until after page transitions so element positions are final.
    const transitionAncestor = el.closest('.page-enter-active')
    if (transitionAncestor) {
      const handler = () => setupObserver(el)
      transitionAncestor.addEventListener('transitionend', handler, { once: true })
      cleanupTransition = () => transitionAncestor.removeEventListener('transitionend', handler)
    } else {
      requestAnimationFrame(() => setupObserver(el))
    }
  })

  onUnmounted(() => {
    cleanupTransition?.()
    cleanupTransition = null
    observer?.disconnect()
    observer = null
  })

  return { elRef, isVisible }
}
