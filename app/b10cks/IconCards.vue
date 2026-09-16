<script setup lang="ts">
import { NuxtLink } from '#components'

import type { B10cksIconCards } from './types'

const props = defineProps<{ block: B10cksIconCards; isFirst?: boolean }>()

const buildLink = useB10cksLink()
const { elRef, isVisible } = useOnceVisible()

const isTile = computed(() => props.block.variant === 'tile')

const cells = computed(() =>
  (props.block.items ?? []).map((item) => ({ item, link: buildLink(item.link) }))
)

const gridClass = computed(
  () =>
    ({
      2: 'sm:grid-cols-2',
      3: 'sm:grid-cols-2 lg:grid-cols-3',
      4: 'sm:grid-cols-2 lg:grid-cols-4',
      5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
      6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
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
    <div v-if="block.subheader || block.header">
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
    <div
      :class="['block-grid fx-item', gridClass]"
      style="--fx-i: 2"
    >
      <component
        :is="link ? NuxtLink : 'div'"
        v-for="{ item, link } in cells"
        :key="item.id"
        v-editable="item"
        v-bind="link"
        :class="[
          'group',
          isTile
            ? 'cell-wash grid place-items-center gap-2.5 px-3 py-7 text-center text-[13px] text-foreground'
            : 'cell',
          link && 'cell-link',
        ]"
      >
        <template v-if="isTile">
          <!-- Brand marks are not square, so height drives the size and the width follows. -->
          <Icon
            v-if="item.icon"
            :name="item.icon"
            aria-hidden="true"
            class="h-7 w-auto max-w-11 text-primary"
          />
          <span
            v-else
            aria-hidden="true"
            class="h-7"
          />
          <strong
            v-editable-field="{ id: item.id, field: 'label' }"
            class="text-[22px] leading-none font-semibold tracking-[-0.03em] text-primary"
            >{{ item.label }}</strong
          >
          <span
            v-if="item.content"
            v-editable-field="{ id: item.id, field: 'content' }"
            >{{ item.content }}</span
          >
        </template>
        <template v-else>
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
              :name="item.icon.includes(':') ? item.icon : `lucide:${item.icon}`"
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
        </template>
      </component>
    </div>
  </section>
</template>
