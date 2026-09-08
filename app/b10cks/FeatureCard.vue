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
      'diagram-host cell cell-wash wash-paper group gap-0 px-[clamp(24px,2.2vw,36px)] pt-9 pb-10 lg:pt-10 lg:pb-11',
      link && 'cell-link',
    ]"
    :style="block.accent ? { '--accent': `var(--${block.accent})` } : undefined"
  >
    <div class="flex items-center justify-between">
      <span
        v-if="block.count"
        v-editable-field="{ id: block.id, field: 'count' }"
        class="font-mono text-[11px] tracking-wider text-muted-foreground uppercase"
        >{{ block.count }}</span
      >
      <Icon
        v-if="block.icon"
        :name="block.icon"
        aria-hidden="true"
        class="ml-auto size-[23px] text-accent transition-transform duration-300 ease-butter group-hover:-translate-y-[3px]"
      />
    </div>

    <FeatureDiagram
      v-if="block.diagram && block.diagram !== 'none'"
      :kind="block.diagram"
      :labels="diagramLabels"
      class="mt-6 mb-8 lg:mt-8 lg:mb-10"
    />

    <h3
      v-editable-field="{ id: block.id, field: 'header' }"
      class="mb-[18px] text-[26px] leading-[1.2] font-medium tracking-[-0.028em] text-balance text-primary lg:text-[27px]"
    >
      {{ block.header }}
    </h3>
    <p
      v-if="block.content"
      v-editable-field="{ id: block.id, field: 'content' }"
      class="text-base leading-[1.8] text-foreground sm:max-w-[320px]"
    >
      {{ block.content }}
    </p>

    <span
      v-if="link"
      aria-hidden="true"
      class="mt-auto flex items-center justify-between pt-7 font-mono text-[11px] tracking-wider text-muted-foreground uppercase lg:pt-8"
    >
      {{ block.linkLabel || t('featureCard.explore', 'Explore the feature') }}
      <Icon
        name="lucide:arrow-up-right"
        class="size-4 transition-[transform,color] duration-300 ease-butter group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
      />
    </span>
  </component>
</template>
