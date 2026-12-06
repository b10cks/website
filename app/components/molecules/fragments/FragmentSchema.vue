<script setup lang="ts">
import type { B10cksFragmentSchema } from '~/b10cks/types'

/** A block type as developers meet it: its slug, kind and typed fields with their flags. */
const props = defineProps<{ block: B10cksFragmentSchema }>()

const fields = computed(() =>
  (props.block.fields?.rows ?? [])
    .filter((row) => row.cells.key)
    .map((row) => ({
      id: row.id,
      key: row.cells.key,
      type: row.cells.type,
      flags:
        row.cells.flags
          ?.split(',')
          .map((flag) => flag.trim())
          .filter(Boolean) ?? [],
    }))
)
</script>

<template>
  <FragmentFrame>
    <div class="flex items-center gap-2 border-b border-line px-3.5 py-2.5">
      <Icon
        name="lucide:box"
        class="size-3.5 shrink-0 text-brand-bright"
        aria-hidden="true"
      />
      <code class="font-mono text-xs text-ink">{{ block.slug }}</code>
      <span
        v-if="block.kind"
        class="ml-auto rounded-xs border border-line-strong px-1.5 text-[10px] leading-4 text-ink-mute"
        >{{ block.kind }}</span
      >
    </div>
    <ul class="divide-y divide-line font-mono text-[11.5px]">
      <li
        v-for="field in fields"
        :key="field.id"
        class="flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3.5 py-2"
      >
        <span class="text-ink">{{ field.key }}</span>
        <span class="text-hue-violet">{{ field.type }}</span>
        <span
          v-if="field.flags.length"
          class="ml-auto flex flex-wrap gap-1"
        >
          <span
            v-for="flag in field.flags"
            :key="flag"
            class="rounded-xs bg-raised-3/60 px-1.5 text-[10px] leading-4 text-ink-mute"
            >{{ flag }}</span
          >
        </span>
      </li>
    </ul>
  </FragmentFrame>
</template>
