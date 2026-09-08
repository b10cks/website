<script setup lang="ts">
import { NuxtLink } from '#components'

import type { B10cksItem, B10cksLink } from './types'

interface B10cksIconCardItem extends B10cksItem {
  icon?: string
  label: string
  content?: string
  link?: B10cksLink
}

interface B10cksIconCards extends B10cksItem {
  header?: string
  subheader?: string
  cols?: number
  items?: B10cksIconCardItem[]
}

const props = defineProps<{ block: B10cksIconCards; isFirst?: boolean }>()

const buildLink = useB10cksLink()
const { elRef, isVisible } = useOnceVisible()

const cells = computed(() =>
  (props.block.items ?? []).map((item) => ({ item, link: buildLink(item.link) }))
)

const gridClass = computed(
  () =>
    ({
      2: 'sm:grid-cols-2',
      3: 'sm:grid-cols-2 lg:grid-cols-3',
      4: 'sm:grid-cols-2 lg:grid-cols-4',
    })[props.block.cols ?? 4] ?? 'sm:grid-cols-2 lg:grid-cols-4'
)
</script>

<template>
  <section
    ref="elRef"
    v-editable="block"
    class="fx-group grid gap-8"
    :data-visible="isVisible"
  >
    <div
      v-if="block.subheader || block.header"
      class="rail-pad"
    >
      <p
        v-if="block.subheader"
        v-editable-field="{ id: block.id, field: 'subheader' }"
        class="eyebrow fx-item mb-6"
      >
        {{ block.subheader }}
      </p>
      <component
        :is="isFirst ? 'h1' : 'h2'"
        v-if="block.header"
        v-editable-field="{ id: block.id, field: 'header' }"
        class="fx-item text-3xl font-semibold tracking-tight text-balance text-primary lg:text-4xl"
        style="--fx-i: 1"
      >
        {{ block.header }}
      </component>
    </div>
    <div :class="['block-grid', gridClass]">
      <component
        :is="link ? NuxtLink : 'div'"
        v-for="({ item, link }, index) in cells"
        :key="item.id"
        v-editable="item"
        v-bind="link"
        :class="['fx-item fx-fade cell group', link && 'cell-link']"
        :style="{ '--fx-i': index + 2 }"
      >
        <Icon
          v-if="link"
          name="lucide:arrow-up-right"
          aria-hidden="true"
          class="cell-arrow"
        />
        <OverdrawnBorder
          v-if="item.icon"
          class="cell-icon"
        >
          <Icon
            :name="`lucide:${item.icon}`"
            aria-hidden="true"
          />
        </OverdrawnBorder>
        <div class="flex flex-col gap-2">
          <span
            v-editable-field="{ id: item.id, field: 'label' }"
            class="font-semibold text-primary"
            >{{ item.label }}</span
          >
          <p
            v-if="item.content"
            v-editable-field="{ id: item.id, field: 'content' }"
            class="text-sm leading-relaxed text-muted-foreground"
          >
            {{ item.content }}
          </p>
        </div>
      </component>
    </div>
  </section>
</template>
