<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    drawing: string
    note?: string
    animate?: 'none' | 'lift'
  }>(),
  { animate: 'none' }
)

const files = import.meta.glob('@/assets/icons/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const byName = new Map(
  Object.entries(files).map(([path, source]) => [
    path
      .split('/')
      .pop()!
      .replace(/\.svg$/, ''),
    source,
  ])
)

const markup = computed(() => byName.get(props.drawing.replace(/^b10cks:/, '')) ?? '')

const { elRef, isVisible } = useOnceVisible()
</script>

<template>
  <div
    v-if="markup"
    ref="elRef"
    class="plate"
    :data-visible="isVisible"
    :data-animate="animate"
    aria-hidden="true"
  >
    <!-- eslint-disable-next-line vue/no-v-html -- build-time repo asset, see the block comment above -->
    <div v-html="markup" />
    <p
      v-if="note"
      class="mt-3 font-mono text-[8px] tracking-widest text-muted-foreground uppercase"
    >
      {{ note }}
    </p>
  </div>
</template>
