<script setup lang="ts">
import { NuxtLink } from '#components'

import type { B10cksButton } from '~/b10cks/types'

const props = defineProps<{ block: B10cksButton }>()
const buildLink = useB10cksLink()

const arrow = computed(
  () =>
    ({
      'up-right': {
        icon: 'lucide:arrow-up-right',
        motion: 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
      },
      right: { icon: 'lucide:arrow-right', motion: 'group-hover:translate-x-1' },
      down: { icon: 'lucide:arrow-down', motion: 'group-hover:translate-y-0.5' },
    })[props.block.arrow ?? 'none']
)
</script>

<template>
  <UiButton
    v-editable="block"
    :as="NuxtLink"
    :variant="block.variant"
    :size="block.size ?? 'default'"
    :disabled="block.disabled"
    :class="arrow && 'group'"
    v-bind="buildLink(block.link)"
  >
    <span v-editable-field="{ id: block.id, field: 'label' }">{{ block.label }}</span>
    <Icon
      v-if="arrow"
      :name="arrow.icon"
      aria-hidden="true"
      :class="['btn-arrow', arrow.motion]"
    />
  </UiButton>
</template>
