<script lang="ts" setup>
import type { B10cksFeatureLinkItem } from '~/b10cks/types'

const buildLink = useB10cksLink()
const props = defineProps<{ block: B10cksFeatureLinkItem }>()
</script>

<template>
  <div
    class="flex pb-6"
    v-editable="block"
  >
    <NuxtLink
      v-bind="buildLink(block.link)"
      :style="{ '--accent': `var(--${block.accent || 'primary'})` }"
      role="button"
      :aria-label="block.label"
    >
      <div class="flex items-center gap-2">
        <span
          v-if="block.icon"
          class="rounded-sm bg-accent/20 p-0.5 text-accent"
        >
          <Icon :name="`lucide:${block.icon}`" />
        </span>
        <span
          class="font-semibold text-primary"
          v-editable-field="{ id: block.id, field: 'label' }"
          >{{ block.label }}</span
        >
        <UiBadge
          v-if="block.badge"
          variant="ghost"
          size="xs"
          v-editable-field="{ id: block.id, field: 'badge' }"
          >{{ block.badge }}</UiBadge
        >
      </div>
      <p
        class="mt-1 text-sm leading-relaxed"
        v-editable-field="{ id: block.id, field: 'description' }"
      >
        {{ block.description }}
      </p>
    </NuxtLink>
  </div>
</template>
