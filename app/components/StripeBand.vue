<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    height?: 'sm' | 'md'
    drift?: boolean
    marks?: boolean
    labelLeft?: string
    labelRight?: string
  }>(),
  { height: 'md', drift: false, marks: true }
)

const hasLabels = computed(() => Boolean(props.labelLeft || props.labelRight))
</script>

<template>
  <div
    class="content-full-width content-grid relative border-y border-border-strong"
    :aria-hidden="hasLabels ? undefined : 'true'"
  >
    <div
      :class="[
        'bg-stripes col-[content] flex items-center justify-between px-4 lg:px-6',
        height === 'sm' && !hasLabels ? 'h-12' : 'h-12 sm:h-16',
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
    <div
      v-if="marks"
      class="frame-layer content-full-width content-grid"
    >
      <div class="relative">
        <span class="reg-mark reg-mark-tl" />
        <span class="reg-mark reg-mark-tr" />
        <span class="reg-mark reg-mark-bl" />
        <span class="reg-mark reg-mark-br" />
      </div>
    </div>
  </div>
</template>
