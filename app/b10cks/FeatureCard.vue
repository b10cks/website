<script setup lang="ts">
import { NuxtLink } from '#components'

import type { B10cksFeatureCard } from './types'
const props = defineProps<{ block: B10cksFeatureCard }>()

const buildLink = useB10cksLink()
const { t } = await useB10cksTranslations()

const link = computed(() => buildLink(props.block.link))
const diagramLabels = computed(() =>
  (props.block.diagramLabels ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
)
</script>

<template>
  <component
    :is="link ? NuxtLink : 'div'"
    v-editable="block"
    v-bind="link"
    :class="[
      'diagram-host cell-wash group flex h-full min-w-0 flex-col p-5 lg:p-6',
      link && 'cell-link',
    ]"
    :style="block.accent ? { '--accent': `var(--${block.accent})` } : undefined"
  >
    <div class="flex items-center justify-between gap-2">
      <span
        v-if="block.count"
        v-editable-field="{ id: block.id, field: 'count' }"
        class="font-mono text-[10px] leading-[1.5] tracking-[0.035em] text-muted-foreground uppercase"
        >{{ block.count }}</span
      >
      <Icon
        v-if="block.icon"
        :name="block.icon"
        aria-hidden="true"
        class="ml-auto size-[22px] text-accent transition-transform duration-300 ease-butter group-hover:-translate-y-[3px]"
      />
    </div>

    <FeatureDiagram
      v-if="block.diagram && block.diagram !== 'none'"
      :kind="block.diagram"
      :labels="diagramLabels"
      class="mt-5"
    />

    <h3
      v-editable-field="{ id: block.id, field: 'header' }"
      class="mt-4 text-[22px] leading-[1.25] font-medium tracking-[-0.02em] text-balance text-primary"
    >
      {{ block.header }}
    </h3>
    <p
      v-if="block.content"
      v-editable-field="{ id: block.id, field: 'content' }"
      class="mt-3.5 text-[15px] leading-[1.65] text-pretty text-foreground"
    >
      {{ block.content }}
    </p>

    <span
      v-if="link"
      aria-hidden="true"
      class="mt-auto flex items-center justify-between gap-2 pt-7 text-xs text-accent"
    >
      {{ block.linkLabel || t('featureCard.explore', 'Explore the feature') }}
      <Icon
        name="lucide:arrow-up-right"
        class="size-3.5 transition-transform duration-300 ease-butter group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </span>
  </component>
</template>
