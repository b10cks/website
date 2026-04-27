<script setup lang="ts">
import { useIntersectionObserver, usePreferredReducedMotion } from '@vueuse/core'

const props = withDefaults(
  defineProps<{
    value: number
    damping?: number
    stiffness?: number
    locale?: string
    options?: Intl.NumberFormatOptions
    label?: string
  }>(),
  {
    damping: 0.7,
    stiffness: 0.2,
    locale: 'en-US',
    options: () => ({
      maximumFractionDigits: 0,
    }),
    label: '',
  }
)

const displayNumber = ref(0)
const formattedNumber = ref('0')
const elementRef = ref<HTMLElement | null>(null)
const isIntersecting = ref(false)
const preferredReducedMotion = usePreferredReducedMotion()

let animationFrameId: number | null = null
const numberFormatter = new Intl.NumberFormat(props.locale, props.options)

const animate = () => {
  if (!isIntersecting.value || preferredReducedMotion.value !== 'no-preference') {
    displayNumber.value = props.value
    formattedNumber.value = numberFormatter.format(Math.round(props.value))
    return
  }

  const diff = props.value - displayNumber.value
  if (Math.abs(diff) < 0.01) {
    displayNumber.value = props.value
    formattedNumber.value = numberFormatter.format(Math.round(props.value))
    return
  }

  const velocity = diff * props.stiffness
  displayNumber.value += velocity * (1 - props.damping)

  formattedNumber.value = numberFormatter.format(Math.round(displayNumber.value))

  animationFrameId = requestAnimationFrame(animate)
}

const startAnimation = () => {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId)
  }
  if (preferredReducedMotion.value === 'no-preference') {
    animationFrameId = requestAnimationFrame(animate)
  } else {
    displayNumber.value = props.value
    formattedNumber.value = numberFormatter.format(Math.round(props.value))
  }
}

watch(() => props.value, startAnimation)

watch(isIntersecting, (newValue) => {
  if (newValue) {
    startAnimation()
  } else if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId)
  }
})

useIntersectionObserver(
  elementRef,
  ([entry]) => {
    isIntersecting.value = entry.isIntersecting
  },
  { threshold: 0.9 }
)

onUnmounted(() => {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId)
  }
})

const ariaLabel = computed(() => {
  return props.label
    ? `${props.label}: ${formattedNumber.value}`
    : `Current value: ${formattedNumber.value}`
})
</script>

<template>
  <div
    ref="elementRef"
    :aria-label="ariaLabel"
    role="status"
    aria-live="polite"
  >
    {{ formattedNumber }}
    <span class="sr-only">{{ props.label }}</span>
  </div>
</template>
