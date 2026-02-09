<script setup lang="ts">
import type { B10cksSimpleMenuItem } from '~/b10cks/types'
const buildLink = useB10cksLink()

defineProps<{ block: B10cksSimpleMenuItem; activeClass?: string }>()
</script>

<template>
  <NuxtLink
    v-editable="block"
    v-bind="buildLink(block.link)"
  >
    <span
      v-editable-field="{ id: block.id, field: 'label' }"
      class="font-medium hover:text-primary"
      >{{ block.label }}</span
    >
  </NuxtLink>
</template>
