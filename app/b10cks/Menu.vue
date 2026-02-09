<script setup lang="ts">
import type { B10cksMenu } from '~/b10cks/types'

defineProps<{ block: B10cksMenu }>()
</script>

<template>
  <div
    v-editable="block"
    class="px-2"
  >
    <div
      v-if="block.header"
      v-editable-field="{ id: block.id, field: 'header' }"
      class="my-2 p-2 font-mono text-xs tracking-widest text-muted-foreground uppercase"
    >
      {{ block.header }}
    </div>
    <nav
      class="-mx-2 flex flex-col gap-2"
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
