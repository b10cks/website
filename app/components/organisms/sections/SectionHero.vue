<script setup lang="ts">
import type { B10cksHero } from '~/b10cks/types'

/**
 * Page opener. `home` pairs the headline with the assembling b10cks mark, `page` places a product
 * view beside the text, `compact` is text only for documents and listings. Nothing here waits for
 * a scroll reveal: the heading is usually the LCP element and must paint with the first frame.
 */
const props = defineProps<{ block: B10cksHero }>()

const size = computed(() => props.block.size ?? 'page')
const hasVisual = computed(
  () =>
    size.value !== 'compact' &&
    (props.block.image?.full_path || (props.block.visual && props.block.visual !== 'none'))
)
const homeVisual = computed(() =>
  size.value === 'home' && !props.block.image?.full_path
    ? props.block.visual === 'none'
      ? 'blocks'
      : props.block.visual
    : props.block.visual
)
</script>

<template>
  <PageSection
    v-editable="block"
    as="header"
    :seam="false"
    :pad="size === 'compact' ? 'md' : 'none'"
    class="overflow-hidden"
  >
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-1"
    >
      <div class="dot-field absolute inset-x-0 -top-40 h-[720px]" />
      <div
        v-if="size === 'home'"
        class="absolute top-[-280px] left-1/2 h-[640px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.7_0.155_247/16%),transparent)]"
      />
    </div>

    <div
      :class="[
        size === 'home' &&
          'grid grid-cols-1 items-center gap-14 pt-16 pb-20 md:pt-24 md:pb-28 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-10',
        size === 'page' &&
          (hasVisual
            ? 'grid grid-cols-1 items-center gap-14 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]'
            : 'py-20 md:py-32'),
      ]"
    >
      <div class="flex min-w-0 flex-col">
        <div
          v-if="block.showUpdates"
          class="mb-8"
        >
          <UpdatesPill />
        </div>
        <SectionIntro
          :block-id="block.id"
          :eyebrow="block.eyebrow"
          :title="block.title"
          :lead="block.lead"
          as="h1"
          :size="size === 'home' ? 'display' : 'title'"
          :reveal="false"
        >
          <ActionRow
            v-if="block.actions?.length"
            :actions="block.actions"
            class="mt-3"
          />
        </SectionIntro>
        <StepRail
          v-if="block.steps?.length"
          :steps="block.steps"
          class="mt-12 w-full md:mt-16"
        />
      </div>

      <div
        v-if="hasVisual || size === 'home'"
        class="relative min-w-0"
      >
        <VisualStage
          :visual="size === 'home' ? homeVisual : block.visual"
          :image="block.image"
          priority
        />
      </div>
    </div>
  </PageSection>
</template>
