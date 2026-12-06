<script setup lang="ts">
import type { CategoryOption } from '~/composables/useCategoryFilter'

/** Toggle buttons for a category filter, with a live count of the results for screen readers. */
defineProps<{
  options: CategoryOption[]
  active: string | null
  total: number
  allLabel: string
  groupLabel: string
  status: string
}>()

const emit = defineEmits<{ select: [key: string | null] }>()

function buttonClass(active: boolean) {
  return [
    'inline-flex h-9 cursor-pointer items-center gap-2 rounded-xs border px-3 text-sm font-[520] transition-colors duration-200',
    active
      ? 'border-line-bright bg-raised-2 text-ink'
      : 'border-line text-ink-mute hover:border-line-strong hover:text-ink',
  ]
}
</script>

<template>
  <div>
    <div
      role="group"
      :aria-label="groupLabel"
      class="flex flex-wrap items-center gap-2"
    >
      <button
        type="button"
        :aria-pressed="!active"
        :class="buttonClass(!active)"
        @click="emit('select', null)"
      >
        {{ allLabel }}
        <span
          aria-hidden="true"
          class="text-ink-faint"
          >{{ total }}</span
        >
      </button>
      <button
        v-for="option in options"
        :key="option.key"
        type="button"
        :aria-pressed="active === option.key"
        :class="buttonClass(active === option.key)"
        @click="emit('select', option.key)"
      >
        <span
          aria-hidden="true"
          class="size-1.5 rounded-full"
          :style="{ background: option.accent }"
        />
        {{ option.label }}
        <span
          aria-hidden="true"
          class="text-ink-faint"
          >{{ option.count }}</span
        >
      </button>
    </div>
    <p
      role="status"
      class="sr-only"
    >
      {{ status }}
    </p>
  </div>
</template>
