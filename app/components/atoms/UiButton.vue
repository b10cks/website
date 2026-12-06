<script setup lang="ts">
import type { RouteLocationRaw } from '#vue-router'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonArrow = 'none' | 'right' | 'up-right' | 'down'

const props = withDefaults(
  defineProps<{
    to?: RouteLocationRaw
    target?: string
    variant?: ButtonVariant
    size?: 'sm' | 'md' | 'lg'
    arrow?: ButtonArrow
    type?: 'button' | 'submit'
  }>(),
  { variant: 'secondary', size: 'md', arrow: 'none', type: 'button' }
)

const external = computed(() => props.target === '_blank')

const classes = computed(() => [
  'group/button relative inline-flex shrink-0 items-center justify-center gap-2 font-[520] whitespace-nowrap select-none',
  'transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-out active:scale-[0.98]',
  {
    sm: 'h-8 rounded-sm px-3 text-sm',
    md: 'h-10 rounded-md px-4 text-[0.9375rem]',
    lg: 'h-12 rounded-md px-5 text-base',
  }[props.size],
  {
    primary:
      'bg-ink text-canvas shadow-[0_1px_0_0_oklch(1_0_0/40%)_inset,0_8px_24px_-12px_oklch(0.8_0.12_240/60%)] hover:bg-white hover:shadow-[0_1px_0_0_oklch(1_0_0/40%)_inset,0_10px_32px_-10px_oklch(0.8_0.12_240/80%)]',
    secondary:
      'border border-line-strong bg-raised/70 text-ink backdrop-blur-sm hover:border-line-bright hover:bg-raised-2',
    ghost: 'px-0 text-ink hover:text-brand-bright',
  }[props.variant],
])

const arrowPath = computed(
  () =>
    ({
      right: 'M3 8h10m-4-4 4 4-4 4',
      'up-right': 'M5 11 11 5M6 5h5v5',
      down: 'M8 3v10m-4-4 4 4 4-4',
      none: '',
    })[props.arrow]
)

const arrowMotion = computed(
  () =>
    ({
      right: 'group-hover/button:translate-x-0.5',
      'up-right': 'group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5',
      down: 'group-hover/button:translate-y-0.5',
      none: '',
    })[props.arrow]
)
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    :target="target"
    :rel="external ? 'noopener' : undefined"
    :class="classes"
  >
    <slot />
    <svg
      v-if="arrow !== 'none'"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      :class="['size-4 transition-transform duration-300 ease-spring', arrowMotion]"
    >
      <path :d="arrowPath" />
    </svg>
  </NuxtLink>
  <button
    v-else
    :type="type"
    :class="classes"
  >
    <slot />
  </button>
</template>
