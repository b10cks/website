<script lang="ts" setup>
import type { B10cksFeatureLinksGroup } from '~/b10cks/types'

defineProps<{ block: B10cksFeatureLinksGroup }>()
</script>

<template>
  <div v-editable="block">
    <h3
      v-if="block.header"
      v-editable-field="{ id: block.id, field: 'header' }"
      :style="{ '--accent': `var(--${block.accent || 'primary'})` }"
      :class="['mb-4 font-mono text-sm text-accent uppercase']"
    >
      {{ block.header }}
    </h3>
    <div class="nav-within grid gap-6 divide-y border-t pt-6">
      <B10cksComponent
        v-for="(b, i) in block.items"
        :key="b.id"
        :block="b"
        :is-first="i === 0"
      />
    </div>
  </div>
</template>
