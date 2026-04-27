<script setup lang="ts">
import type { B10cksCredits } from '~/b10cks/types'

const props = defineProps<{ block: B10cksCredits }>()

const processedBlocks = useProcessedBlocks(() => props.block?.content || [])
</script>

<template>
  <section
    v-editable="block"
    class="content-full-width -mt-16 !-mb-36 bg-black"
  >
    <div class="h-[60vh]">
      <div class="sticky top-1/2 mt-[30vh]">
        <img
          v-if="block.logo"
          v-editable-field="{ id: block.id, field: 'logo' }"
          :src="`${block.logo.url}`"
          :alt="block.logo.data?.alt"
          class="mx-auto max-h-12"
        />
      </div>
    </div>
    <div class="content-grid mt-24">
      <div class="mx-auto flex w-full flex-col items-center gap-6">
        <B10cksComponent
          v-for="item in processedBlocks"
          :key="item.id"
          :block="item"
          :style="item.style"
        />
      </div>
    </div>
    <div class="sticky bottom-0 h-32 w-full bg-gradient-to-b from-transparent to-black" />
  </section>
</template>

<style scoped></style>
