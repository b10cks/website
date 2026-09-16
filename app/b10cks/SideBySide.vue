<script setup lang="ts">
import type { B10cksSideBySide } from '~/b10cks/types'

const props = defineProps<{ block: B10cksSideBySide }>()
const isFullWidth = computed(() => props.block.fullA)
const isEven = computed(() => props.block.split === 'even')
const orientation = computed(() => props.block.orientation || 'a-b')

const columnClasses = computed(() => {
  const baseClasses = {
    a: {
      'a-b': 'col-span-12 md:col-span-6',
      'b-a': 'col-start-1 col-end-13 md:order-2 md:col-start-7 md:col-end-13',
    },
    b: {
      'a-b': 'md:col-start-8 md:col-end-12',
      'b-a': 'md:order-1 md:col-start-2 md:col-end-6',
    },
  }

  const evenClasses = {
    a: {
      'a-b': 'col-span-12 md:col-span-6',
      'b-a': 'col-span-12 md:order-2 md:col-start-7 md:col-end-13',
    },
    b: {
      'a-b': 'col-span-12 md:col-start-7 md:col-end-13',
      'b-a': 'col-span-12 md:order-1 md:col-span-6',
    },
  }

  const fullWidthClasses = {
    a: {
      'a-b': 'md:scale-125 md:-translate-x-1/4',
      'b-a': 'md:scale-125 md:translate-x-1/4',
    },
    b: {
      'a-b': 'col-start-2 col-end-11 md:col-start-8 md:col-end-11',
      'b-a': 'col-start-2 col-end-11',
    },
  }

  if (isEven.value) {
    return {
      a: ['min-w-0 md:self-stretch md:content-center', evenClasses.a[orientation.value]],
      b: ['z-10 min-w-0 md:self-stretch md:content-center', evenClasses.b[orientation.value]],
    }
  }

  return {
    a: [
      'min-w-0',
      baseClasses.a[orientation.value],
      isFullWidth.value ? fullWidthClasses.a[orientation.value] : '',
    ],
    b: [
      'z-10 min-w-0 space-y-12 md:content-center',
      baseClasses.b[orientation.value],
      isFullWidth.value ? fullWidthClasses.b[orientation.value] : '',
    ],
  }
})

const processedColumnA = useProcessedBlocks(() => props.block.columnA)
const processedColumnB = useProcessedBlocks(() => props.block.columnB)
</script>

<template>
  <section
    v-editable="block"
    :class="[isFullWidth ? 'content-full-width overflow-x-clip' : '', isEven ? 'plate-host' : '']"
  >
    <div
      :class="[
        'space-y-12 md:space-y-0',
        isEven ? 'md:gap-14' : 'md:gap-6',
        isFullWidth ? 'content-grid items-center' : 'grid md:grid-cols-12',
      ]"
    >
      <div :class="columnClasses.a">
        <B10cksComponent
          v-for="(block, i) in processedColumnA"
          :key="block.id"
          :block="block"
          :is-first="i === 0"
          :style="block.style"
        />
      </div>
      <div :class="columnClasses.b">
        <B10cksComponent
          v-for="(block, i) in processedColumnB"
          :key="block.id"
          :block="block"
          :is-first="i === 0"
          :style="block.style"
        />
      </div>
    </div>
  </section>
</template>
