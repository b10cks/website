<script setup lang="ts">
import { NuxtLink } from '#components'
import type { B10cksButton } from '~/b10cks/types'

defineProps<{ block: B10cksButton }>()
const buildLink = useB10cksLink()
</script>

<template>
  <UiButton
    v-editable="block"
    :as="NuxtLink"
    :variant="block.variant"
    :size="block.size ?? 'default'"
    :disabled="block.disabled"
    v-bind="buildLink(block.link)"
  >
    <span v-editable-field="{ id: block.id, field: 'label' }">{{ block.label }}</span>
  </UiButton>
</template>
