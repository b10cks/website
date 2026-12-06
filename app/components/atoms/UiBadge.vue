<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'neutral' | 'brand' }>(), { tone: 'neutral' })
</script>

<template>
  <span
    :class="[
      'inline-flex h-6 items-center gap-1.5 rounded-xs border px-2 text-xs font-[520] tracking-[0.01em]',
      tone === 'brand'
        ? 'border-brand/30 bg-brand/10 text-brand-bright'
        : 'border-line-strong bg-raised text-ink-soft',
    ]"
  >
    <slot />
  </span>
</template>
