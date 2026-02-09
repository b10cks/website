import { useElementBounding, useScroll, useWindowSize } from '@vueuse/core'
import type { Ref } from 'vue'
import { computed } from 'vue'

export function useScrollProgress(
  containerRef: Ref<HTMLElement | null>,
  endAtBottom: boolean = false
) {
  const { y: scrollY } = useScroll()
  const { height: windowHeight } = useWindowSize()
  const { top, height } = useElementBounding(containerRef)

  const calculateProgress = (
    scrollPosition: number,
    elementTop: number,
    elementHeight: number,
    viewportHeight: number
  ) => {
    const start = elementTop - viewportHeight
    const end = endAtBottom
      ? elementTop + elementHeight - viewportHeight
      : elementTop + elementHeight
    return Math.max(0, Math.min(1, (scrollPosition - start) / (end - start)))
  }

  const progress = computed(() =>
    calculateProgress(
      scrollY.value,
      top.value,
      height.value,
      windowHeight.value
    )
  )

  return { progress }
}
