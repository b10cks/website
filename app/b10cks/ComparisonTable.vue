<script setup lang="ts">
import type { B10cksComparisonTable } from '~/b10cks/types'

/** b10cks against one other product. "yes" and "no" cells become marks; anything else is text. */
const props = defineProps<{ block: B10cksComparisonTable }>()

const { t } = await useB10cksTranslations()
const rows = computed(() => props.block.rows?.rows ?? [])

const YES = new Set(['yes', 'ja', 'true', '✓'])
const NO = new Set(['no', 'nein', 'false', '-', '—', '✗'])

function kind(value?: string) {
  const normalized = value?.trim().toLowerCase() ?? ''
  if (YES.has(normalized)) return 'yes'
  if (NO.has(normalized)) return 'no'
  return 'text'
}
</script>

<template>
  <PageSection v-editable="block">
    <SectionIntro
      :block-id="block.id"
      :eyebrow="block.eyebrow"
      :title="block.title"
      :lead="block.lead"
      class="mb-12 md:mb-16"
    />
    <div
      v-reveal
      class="reveal-item panel overflow-x-auto"
    >
      <table class="w-full min-w-[560px] border-collapse text-left text-[0.9375rem]">
        <thead>
          <tr class="border-b border-line">
            <th
              scope="col"
              class="w-[44%] px-6 py-5 font-[500] text-ink-mute"
            >
              {{ t('labels.compare.feature', 'Feature') }}
            </th>
            <th
              scope="col"
              class="bg-brand/[0.06] px-6 py-5"
            >
              <BrandMark class="text-[0.9em]" />
            </th>
            <th
              scope="col"
              class="px-6 py-5 text-[1.0625rem] font-[540] text-ink"
            >
              {{ block.competitor }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in rows"
            :key="row.id"
            class="border-b border-line transition-colors last:border-b-0 hover:bg-raised-2/40"
          >
            <th
              scope="row"
              class="px-6 py-4 font-[480] text-ink-soft"
            >
              {{ row.cells.feature }}
            </th>
            <td
              v-for="column in ['b10cks', 'other'] as const"
              :key="column"
              :class="['px-6 py-4', column === 'b10cks' && 'bg-brand/[0.06]']"
            >
              <span
                v-if="kind(row.cells[column]) === 'yes'"
                class="inline-grid size-6 place-items-center rounded-full bg-hue-green/12 text-hue-green"
              >
                <Icon
                  name="lucide:check"
                  class="size-3.5"
                />
                <span class="sr-only">{{ t('labels.compare.yes', 'Yes') }}</span>
              </span>
              <span
                v-else-if="kind(row.cells[column]) === 'no'"
                class="inline-grid size-6 place-items-center text-ink-faint"
              >
                <Icon
                  name="lucide:minus"
                  class="size-3.5"
                />
                <span class="sr-only">{{ t('labels.compare.no', 'No') }}</span>
              </span>
              <span
                v-else
                :class="column === 'b10cks' ? 'text-ink' : 'text-ink-soft'"
                >{{ row.cells[column] }}</span
              >
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <Markdown
      v-if="block.note"
      :content="block.note"
      class="mt-6 max-w-[70ch] text-sm! text-ink-mute"
    />
  </PageSection>
</template>
