<script setup lang="ts">
import type { B10cksChecklist } from './types'
const props = defineProps<{ block: B10cksChecklist }>()

const { elRef, isVisible } = useOnceVisible()

const items = computed(() => props.block.items ?? [])

const marker = computed(() => ({ plus: '+', check: '✓', none: '' })[props.block.marker ?? 'plus'])
const gridClass = computed(
  () =>
    ({ 1: '', 2: 'grid-cols-2', 3: 'grid-cols-2 sm:grid-cols-3' })[items.value.length] ??
    'grid-cols-2 lg:grid-cols-4'
)
</script>

<template>
  <ul
    v-if="items.length"
    ref="elRef"
    v-editable="block"
    :class="['fx-group block-grid', gridClass]"
    :data-visible="isVisible"
    :style="block.accent ? { '--accent': `var(--${block.accent})` } : undefined"
  >
    <li
      v-for="(item, index) in items"
      :key="item.id"
      v-editable="item"
      class="wash-band fx-item fx-fade flex items-center justify-center gap-2 bg-background px-4 py-8 text-center font-mono text-xs tracking-wider text-foreground uppercase"
      :style="{
        '--fx-i': index,
        ...(item.accent ? { '--accent': `var(--${item.accent})` } : {}),
      }"
    >
      <Icon
        v-if="item.icon"
        :name="item.icon"
        aria-hidden="true"
        class="size-4 shrink-0 text-accent"
      />
      <span
        v-else-if="marker"
        aria-hidden="true"
        class="text-accent"
        >{{ marker }}</span
      >
      <span v-editable-field="{ id: item.id, field: 'label' }">{{ item.label }}</span>
    </li>
  </ul>
</template>
