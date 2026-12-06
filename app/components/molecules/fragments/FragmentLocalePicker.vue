<script setup lang="ts">
import type {
  B10cksFragmentLocalePicker,
  B10cksFragmentLocalePickerRowsTableRow,
} from '~/b10cks/types'

/** A picker of languages or regions grouped by area, with the chosen ones checked. */
const props = defineProps<{ block: B10cksFragmentLocalePicker }>()

const { t } = await useB10cksTranslations()

const groups = computed(() => {
  const result: Array<{ title: string; rows: B10cksFragmentLocalePickerRowsTableRow[] }> = []
  for (const row of props.block.rows?.rows ?? []) {
    if (!row.cells.label) continue
    const title = row.cells.group?.trim()
    if (title || !result.length) result.push({ title: title ?? '', rows: [] })
    result.at(-1)?.rows.push(row)
  }
  return result
})
</script>

<template>
  <FragmentFrame :title="block.title">
    <div
      v-if="block.search"
      class="mx-3 mt-3 flex h-8 items-center gap-2 rounded-sm border border-line-strong bg-sunken/60 px-2.5 text-xs text-ink-faint"
      aria-hidden="true"
    >
      <Icon
        name="lucide:search"
        class="size-3.5"
      />
      {{ block.search }}
    </div>
    <div class="grid gap-2 p-3">
      <section
        v-for="group in groups"
        :key="group.title"
        class="grid gap-0.5"
      >
        <h4
          v-if="group.title"
          class="px-1.5 pb-1 text-[11px] font-[520] text-ink-faint"
        >
          {{ group.title }}
        </h4>
        <ul class="grid gap-px">
          <li
            v-for="row in group.rows"
            :key="row.id"
            :class="[
              'flex items-center gap-2.5 rounded-xs px-1.5 py-1.5 text-xs',
              row.cells.state === 'selected' ? 'bg-brand/8 text-ink' : 'text-ink-soft',
            ]"
          >
            <span
              :class="[
                'grid size-3.5 shrink-0 place-items-center rounded-[3px] border',
                row.cells.state === 'selected'
                  ? 'border-brand bg-brand text-canvas'
                  : 'border-line-bright',
              ]"
              aria-hidden="true"
            >
              <Icon
                v-if="row.cells.state === 'selected'"
                name="lucide:check"
                class="size-2.5"
              />
            </span>
            <span class="min-w-0 flex-1 truncate">{{ row.cells.label }}</span>
            <span
              v-if="row.cells.state === 'selected'"
              class="sr-only"
              >{{ t('labels.fragment.selected', 'Selected') }}</span
            >
            <span
              v-if="row.cells.code"
              class="shrink-0 text-[11px] text-ink-faint"
              >{{ row.cells.code }}</span
            >
          </li>
        </ul>
      </section>
    </div>
  </FragmentFrame>
</template>
