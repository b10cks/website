<script setup lang="ts">
import type { RouteLocationRaw } from '#vue-router'

defineProps<{ to: RouteLocationRaw; target?: string }>()
</script>

<template>
  <NuxtLink
    :to="to"
    :target="target"
    :rel="target === '_blank' ? 'noopener' : undefined"
    class="group/link inline-flex items-center gap-1.5 text-[0.9375rem] font-[520] text-ink transition-colors duration-300 hover:text-brand-bright"
  >
    <span
      class="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-px transition-[background-size] duration-500 ease-out group-hover/link:bg-[length:100%_1px]"
    >
      <slot />
    </span>
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      class="size-3.5 transition-transform duration-300 ease-spring group-hover/link:translate-x-0.5"
    >
      <path d="M3 8h10m-4-4 4 4-4 4" />
    </svg>
  </NuxtLink>
</template>
