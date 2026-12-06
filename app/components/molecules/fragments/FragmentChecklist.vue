<script setup lang="ts">
import type { B10cksFragmentChecklist } from '~/b10cks/types'

/** A settings panel whose rows each report a status, such as security features that are on. */
const props = defineProps<{ block: B10cksFragmentChecklist }>()

const rows = computed(() => props.block.rows?.rows.filter((row) => row.cells.label) ?? [])
</script>

<template>
  <FragmentFrame :title="block.title">
    <ul class="divide-y divide-line">
      <li
        v-for="row in rows"
        :key="row.id"
        class="flex items-center gap-3 px-3.5 py-2.5"
      >
        <span class="min-w-0 flex-1 truncate text-ink-soft">{{ row.cells.label }}</span>
        <span
          :class="[
            'flex shrink-0 items-center gap-1.5 text-xs font-[520]',
            row.cells.state === 'off' ? 'text-ink-faint' : 'text-hue-green',
          ]"
        >
          <Icon
            :name="row.cells.state === 'off' ? 'lucide:circle-dashed' : 'lucide:circle-check'"
            class="size-3.5"
            aria-hidden="true"
          />
          {{ row.cells.status }}
        </span>
      </li>
    </ul>
  </FragmentFrame>
</template>
