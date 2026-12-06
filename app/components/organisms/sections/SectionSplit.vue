<script setup lang="ts">
import type { B10cksSplitSection } from '~/b10cks/types'

/** Text beside a visual, an uploaded image or a code window. */
const props = defineProps<{ block: B10cksSplitSection }>()

const hasCode = computed(() => Boolean(props.block.code?.length))
const hasVisual = computed(
  () =>
    hasCode.value ||
    props.block.image?.full_path ||
    (props.block.visual && props.block.visual !== 'none')
)
</script>

<template>
  <PageSection v-editable="block">
    <div
      :class="['grid items-center gap-12 lg:gap-20', hasVisual ? 'lg:grid-cols-2' : 'max-w-3xl']"
    >
      <div :class="['flex flex-col gap-8', block.reverse && 'lg:order-2']">
        <SectionIntro
          :block-id="block.id"
          :eyebrow="block.eyebrow"
          :title="block.title"
          size="title"
        />
        <Markdown
          v-if="block.body"
          v-editable-field="{ id: block.id, field: 'body' }"
          :content="block.body"
          class="max-w-[58ch]"
        />
        <ul
          v-if="block.points?.length"
          v-reveal
          class="grid gap-x-8 gap-y-7 sm:grid-cols-2"
        >
          <li
            v-for="(point, i) in block.points"
            :key="point.id"
            class="reveal-item"
            :style="{ '--i': i }"
          >
            <FeatureCell
              :item="point"
              compact
            />
          </li>
        </ul>
        <ActionRow :actions="block.actions" />
      </div>

      <div
        v-if="hasVisual"
        v-reveal
        class="reveal-item min-w-0"
      >
        <CodeWindow
          v-if="hasCode"
          :files="block.code!"
        />
        <VisualStage
          v-else
          :visual="block.visual"
          :image="block.image"
        />
      </div>
    </div>
  </PageSection>
</template>
