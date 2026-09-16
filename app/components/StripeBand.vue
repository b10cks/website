<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    height?: 'xs' | 'sm' | 'md'
    drift?: boolean
    labelLeft?: string
    labelRight?: string
  }>(),
  { height: 'md', drift: false }
)

const hasLabels = computed(() => Boolean(props.labelLeft || props.labelRight))

/* A band with labels needs room for them, so it never goes below the small height. */
const heightClass = computed(() => {
  if (hasLabels.value) return props.height === 'md' ? 'h-12 sm:h-16' : 'h-12'
  return { xs: 'h-6', sm: 'h-12', md: 'h-12 sm:h-16' }[props.height]
})
</script>

<template>
  <div
    class="content-full-width content-grid"
    :aria-hidden="hasLabels ? undefined : 'true'"
  >
    <div
      :class="[
        'bg-stripes col-rail flex items-center justify-between border-y border-border px-4 [--pattern-size:10px] lg:px-6',
        heightClass,
        drift && 'pattern-drift',
      ]"
    >
      <span
        v-if="labelLeft"
        class="border border-border-strong bg-background px-2.5 py-1.5 font-mono text-[10px] tracking-widest text-foreground uppercase"
        >{{ labelLeft }}</span
      >
      <span
        v-if="labelRight"
        class="hidden border border-border-strong bg-background px-2.5 py-1.5 font-mono text-[10px] tracking-widest text-foreground uppercase sm:inline-block"
        >{{ labelRight }}</span
      >
    </div>
  </div>
</template>
