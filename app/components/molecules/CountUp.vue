<script setup lang="ts">
/**
 * Counts the leading number of a figure up from zero once it scrolls into view, keeping any
 * prefix or suffix (`€0`, `100%`, `12k+`). Non-numeric values render as they are.
 */
const props = defineProps<{ value: string }>()

const parts = computed(() => {
  const match = /^(\D*)(\d+(?:[.,]\d+)?)(.*)$/.exec(props.value)
  if (!match) return null
  const [, prefix = '', number = '0', suffix = ''] = match
  return {
    prefix,
    number: Number(number.replace(',', '.')),
    decimals: number.split(/[.,]/)[1]?.length ?? 0,
    suffix,
  }
})

const el = ref<HTMLElement>()
const display = ref(props.value)

onMounted(() => {
  const target = parts.value
  if (!target || !el.value || matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const render = (n: number) => `${target.prefix}${n.toFixed(target.decimals)}${target.suffix}`
  display.value = render(0)

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    observer.disconnect()
    const start = performance.now()
    const duration = 1400
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      display.value = render(target.number * eased)
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })
  observer.observe(el.value)
  onBeforeUnmount(() => observer.disconnect())
})
</script>

<template>
  <span
    ref="el"
    class="tabular-nums"
  >
    <span aria-hidden="true">{{ display }}</span>
    <span class="sr-only">{{ value }}</span>
  </span>
</template>
