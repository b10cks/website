<script setup lang="ts">
/**
 * The link of a card. It stretches over the nearest positioned ancestor, so the whole card is
 * clickable while the accessible name stays the link text, and draws the focus ring there.
 */
defineProps<{ to: string; target?: string }>()
</script>

<template>
  <NuxtLink
    :to="to"
    :target="target"
    :rel="target === '_blank' ? 'noopener' : undefined"
    class="after:absolute after:inset-0 after:z-2 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-brand"
  >
    <slot />
  </NuxtLink>
</template>
