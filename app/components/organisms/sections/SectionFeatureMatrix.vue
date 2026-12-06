<script setup lang="ts">
import type { B10cksFeatureMatrix, B10cksFeatureMatrixRowsTableRow } from '~/b10cks/types'
import type { Plan } from '~/composables/usePricingPlans'

type ColumnKey = Exclude<keyof B10cksFeatureMatrixRowsTableRow['cells'], 'group' | 'feature'>

interface Column {
  id: string
  name: string
  key?: ColumnKey
  plan?: Plan
}

/**
 * Searchable comparison of plans or products, grouped into sections. With `plans` the columns
 * are the live plans and each table column is matched to a plan by its header; with `custom` the
 * table headers are the columns, minus those left empty or at the CMS default "Column N". The column header sticks while the rows scroll: to the page on
 * wide screens, inside its own scroll box on narrow ones, where the feature column sticks too.
 */
const props = defineProps<{ block: B10cksFeatureMatrix; plans: Plan[] }>()

const { t } = await useB10cksTranslations()
const { locale } = useI18n()

const KEYS: ColumnKey[] = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']
const header = computed(() => props.block.rows?.header ?? {})
const normalize = (value?: string) => value?.trim().toLocaleLowerCase() ?? ''

/** The CMS fills new header cells with "Column N", which counts as empty. */
const label = (key: ColumnKey) => {
  const text = header.value[key]?.trim() ?? ''
  return /^column \d+$/i.test(text) ? '' : text
}

const columns = computed<Column[]>(() => {
  if (props.block.source === 'custom') {
    const rows = props.block.rows?.rows ?? []
    return KEYS.filter((key) => label(key) || rows.some((row) => row.cells[key]?.trim())).map(
      (key) => ({ id: key, key, name: label(key) })
    )
  }
  return props.plans.map((plan) => ({
    id: plan.id,
    name: plan.name,
    plan,
    key: KEYS.find((key) => normalize(header.value[key]) === normalize(plan.name)),
  }))
})

/** Custom tables highlight the b10cks column, if they have one; plans the recommended plan. */
const highlighted = computed(() =>
  props.block.source === 'custom'
    ? columns.value.find((column) => /^b10cks\b/.test(normalize(column.name)))?.id
    : highlightedPlan(props.plans)?.id
)

const offers = computed(
  () => new Map(props.plans.map((plan) => [plan.id, planOffer(plan, t, locale.value)] as const))
)

const groups = computed(() => {
  const result: Array<{ title: string; rows: B10cksFeatureMatrixRowsTableRow[] }> = []
  for (const row of props.block.rows?.rows ?? []) {
    const title = row.cells.group?.trim()
    if (title || !result.length) result.push({ title: title ?? '', rows: [] })
    if (row.cells.feature?.trim()) result.at(-1)?.rows.push(row)
  }
  return result.filter((group) => group.rows.length)
})

const query = ref('')
const visibleGroups = computed(() => {
  const needle = normalize(query.value)
  if (!needle) return groups.value
  return groups.value
    .map((group) =>
      normalize(group.title).includes(needle)
        ? group
        : {
            ...group,
            rows: group.rows.filter((row) => normalize(row.cells.feature).includes(needle)),
          }
    )
    .filter((group) => group.rows.length)
})
const matches = computed(() =>
  visibleGroups.value.reduce((count, group) => count + group.rows.length, 0)
)

const labels = {
  included: t('labels.matrix.included', 'Included'),
  excluded: t('labels.matrix.not_included', 'Not included'),
  addon: t('labels.matrix.add_on', 'Add-on'),
}
const searchLabel = computed(
  () => props.block.searchLabel?.trim() || t('labels.matrix.search', 'Search features')
)
const searchId = useId()
const highlight = 'shadow-[inset_0_0_0_999px_oklch(0.7_0.155_247/6%)]'
</script>

<template>
  <PageSection
    :id="block.anchor"
    v-editable="block"
  >
    <SectionIntro
      :block-id="block.id"
      :eyebrow="block.eyebrow"
      :title="block.title"
      :lead="block.lead"
      class="mb-10 md:mb-14"
    />

    <div class="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      <label
        :for="searchId"
        class="sr-only"
        >{{ searchLabel }}</label
      >
      <div
        class="flex h-10 w-full items-center gap-2.5 rounded-md border border-line-strong bg-raised/70 px-3.5 transition-colors focus-within:border-brand/60 sm:w-80"
      >
        <Icon
          name="lucide:search"
          class="size-4 shrink-0 text-ink-mute"
          aria-hidden="true"
        />
        <input
          :id="searchId"
          v-model="query"
          type="search"
          :placeholder="searchLabel"
          autocomplete="off"
          class="h-full min-w-0 flex-1 bg-transparent text-[0.9375rem] text-ink placeholder:text-ink-mute focus:outline-none"
          @keydown.esc="query = ''"
        />
      </div>
      <p
        role="status"
        class="text-sm text-ink-mute"
      >
        <template v-if="query.trim()">{{
          t('labels.matrix.results', '{count} features shown', { count: matches })
        }}</template>
      </p>
    </div>

    <div
      role="region"
      :aria-label="block.title || searchLabel"
      tabindex="0"
      class="relative max-h-[80svh] overflow-auto rounded-lg border border-line bg-raised xl:max-h-none xl:overflow-visible"
    >
      <table
        class="w-full table-fixed border-separate border-spacing-0 text-left text-[0.8125rem] sm:text-sm"
        :style="{ minWidth: `${132 + columns.length * 136}px` }"
      >
        <caption
          v-if="block.title"
          class="sr-only"
        >
          {{
            block.title
          }}
        </caption>
        <thead class="sticky top-0 z-20 xl:top-[var(--header-height)]">
          <tr>
            <th
              scope="col"
              class="sticky left-0 z-1 w-[132px] border-b border-line bg-raised px-4 py-4 align-bottom font-[500] text-ink-mute sm:w-[200px] md:px-5 lg:w-[26%]"
            >
              {{ header.feature || t('labels.compare.feature', 'Feature') }}
            </th>
            <th
              v-for="column in columns"
              :key="column.id"
              scope="col"
              :class="[
                'border-b border-line bg-raised px-3 py-4 align-bottom font-normal md:px-4',
                column.id === highlighted && highlight,
              ]"
            >
              <span class="flex flex-col items-start gap-1">
                <span class="text-[0.9375rem] font-[540] text-ink">{{ column.name }}</span>
                <span
                  v-if="column.plan"
                  class="text-xs text-ink-mute"
                >
                  {{ offers.get(column.plan.id)?.price
                  }}<template v-if="offers.get(column.plan.id)?.perMonth">
                    / {{ t('labels.plans.month', 'month') }}</template
                  >
                </span>
                <UiButton
                  v-if="column.plan && offers.get(column.plan.id)"
                  :to="offers.get(column.plan.id)?.cta.to"
                  target="_blank"
                  size="sm"
                  :variant="column.id === highlighted ? 'primary' : 'secondary'"
                  class="mt-2 h-auto! min-h-8 w-full py-1.5 leading-tight whitespace-normal!"
                  >{{ offers.get(column.plan.id)?.cta.label }}</UiButton
                >
              </span>
            </th>
          </tr>
        </thead>
        <tbody
          v-for="group in visibleGroups"
          :key="group.title"
        >
          <tr v-if="group.title">
            <th
              :colspan="columns.length + 1"
              scope="colgroup"
              class="border-b border-line bg-raised-2/60 px-4 pt-6 pb-2.5 text-[0.8125rem] font-[540] text-ink md:px-5"
            >
              <span class="sticky left-4 md:left-5">{{ group.title }}</span>
            </th>
          </tr>
          <tr
            v-for="row in group.rows"
            :key="row.id"
            class="group/row"
          >
            <th
              scope="row"
              class="sticky left-0 z-1 border-b border-line bg-raised px-4 py-3 font-[460] text-ink-soft transition-colors group-hover/row:text-ink md:px-5"
            >
              {{ row.cells.feature }}
            </th>
            <td
              v-for="column in columns"
              :key="column.id"
              :class="[
                'border-b border-line px-3 py-3 md:px-4',
                column.id === highlighted && highlight,
              ]"
            >
              <MatrixCell
                :value="column.key ? row.cells[column.key] : undefined"
                :labels="labels"
              />
            </td>
          </tr>
        </tbody>
      </table>
      <div
        v-if="query.trim() && !matches"
        class="flex flex-col items-start gap-3 px-5 py-10"
      >
        <p class="text-ink-soft">
          {{ t('labels.matrix.empty', 'No feature matches "{query}".', { query: query.trim() }) }}
        </p>
        <UiButton
          size="sm"
          @click="query = ''"
          >{{ t('actions.matrix.clear', 'Clear search') }}</UiButton
        >
      </div>
    </div>
    <Markdown
      v-if="block.note"
      :content="block.note"
      class="mt-6 max-w-[70ch] text-sm! text-ink-mute"
    />
  </PageSection>
</template>
