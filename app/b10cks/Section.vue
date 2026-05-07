<script setup lang="ts">
import type { B10cksSection } from '@/b10cks/types'

const props = defineProps<{ block: B10cksSection; isFirst: boolean }>()

const wrapperClasses = computed(() => [
  'content-full-width relative overflow-x-clip lg:overflow-visible',
  {
    sm: 'py-12',
    md: 'py-24',
    lg: 'py-32',
    xl: 'py-48',
  }[props.block.padding ?? 'md'],
  props.block.top && '!-mt-36 xl:!-mt-54',
  props.block.bottom && '!-mb-36 xl:!-mb-48',
])
</script>

<template>
  <section
    v-editable="props.block"
    :style="{ '--accent': `var(--${block.accent || 'primary'})` }"
    :class="wrapperClasses"
  >
    <Background
      v-if="block.background?.length"
      :block="block.background[0]"
    />
    <div class="content-grid relative space-y-36 xl:space-y-48">
      <B10cksComponent
        v-for="(item, index) in props.block.content"
        :key="item.id"
        :block="item"
        :is-first="isFirst && index === 0"
      />
    </div>
  </section>
</template>
