<script setup lang="ts">
import type { B10cksFooterMenu } from '~/b10cks/types'

defineProps<{ block: B10cksFooterMenu }>()
</script>

<template>
  <div v-editable="block">
    <div
      v-if="block.header"
      v-editable-field="{ id: block.id, field: 'header' }"
      class="mb-4 font-mono text-xs tracking-widest text-muted-foreground uppercase"
    >
      {{ block.header }}
    </div>
    <nav
      class="flex flex-col gap-2"
      :aria-label="block.header"
    >
      <B10cksComponent
        v-for="item in block.items"
        :key="item.id"
        :block="item"
      />
    </nav>
  </div>
</template>
