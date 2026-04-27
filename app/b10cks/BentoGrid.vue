<script setup lang="ts">
import type { B10cksBentoGrid, B10cksBentoGridItem } from '~/b10cks/types'

const props = defineProps<{ block: B10cksBentoGrid }>()

const gridClasses = computed(() => {
  return {
    1: 'lg:grid-cols-1',
    2: 'lg:grid-cols-2',
    3: 'lg:grid-cols-3',
    4: 'lg:grid-cols-4',
    5: 'lg:grid-cols-5',
    6: 'lg:grid-cols-6',
    7: 'lg:grid-cols-7',
    8: 'lg:grid-cols-8',
    9: 'lg:grid-cols-9',
    10: 'lg:grid-cols-10',
  }[Math.max(1, Math.min(props.block.cols || 1, 10))]
})

function getItemClass(item: B10cksBentoGridItem) {
  return [
    {
      1: 'lg:col-span-1',
      2: 'lg:col-span-2',
      3: 'lg:col-span-3',
      4: 'lg:col-span-4',
      5: 'lg:col-span-5',
      6: 'lg:col-span-6',
      7: 'lg:col-span-7',
      8: 'lg:col-span-8',
      9: 'lg:col-span-9',
      10: 'lg:col-span-10',
    }[Math.max(1, Math.min(item.cols || 1, 10))],
    {
      1: 'lg:row-span-1',
      2: 'lg:row-span-2',
      3: 'lg:row-span-3',
      4: 'lg:row-span-4',
      5: 'lg:row-span-5',
      6: 'lg:row-span-6',
      7: 'lg:row-span-7',
      8: 'lg:row-span-8',
      9: 'lg:row-span-9',
      10: 'lg:row-span-10',
    }[Math.max(1, Math.min(item.rows * 1, 10))],
  ]
}
</script>

<template>
  <section
    v-editable="block"
    :class="['grid gap-4', gridClasses]"
  >
    <figure
      v-for="item in block.items"
      :key="item.id"
      v-editable="item"
      :class="[getItemClass(item)]"
      class="rounded bg-gradient-to-b from-gray-800 to-gray-950 p-px"
    >
      <div class="relative size-full rounded-[calc(0.5rem-1px)] bg-gray-900 p-[calc(1.5rem-1px)]">
        <Background
          v-if="item.background?.length"
          :block="item.background[0]"
        />
        <B10cksComponent
          v-for="content in item.items"
          :key="content.id"
          :block="content"
        />
      </div>
    </figure>
  </section>
</template>
