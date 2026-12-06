<script setup lang="ts">
import type { B10cksCtaPanel } from '~/b10cks/types'

/**
 * Closing call to action. It stays text only, so it does not repeat the hero art, unless the
 * block picks a `visual` for the side.
 */
const props = defineProps<{ block: B10cksCtaPanel }>()

const visual = computed(() => (props.block.visual === 'none' ? undefined : props.block.visual))
</script>

<template>
  <PageSection
    v-editable="block"
    class="overflow-hidden"
  >
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(60%_70%_at_70%_100%,oklch(0.7_0.155_247/14%),transparent)]"
    />
    <div :class="['relative grid items-center gap-12', visual && 'lg:grid-cols-[1.1fr_0.9fr]']">
      <SectionIntro
        :block-id="block.id"
        :eyebrow="block.eyebrow"
        :title="block.title"
        :lead="block.lead"
        size="title"
      >
        <ActionRow :actions="block.actions" />
      </SectionIntro>
      <div
        v-if="visual"
        class="relative mx-auto w-full max-w-[520px] min-w-0"
      >
        <VisualStage :visual="visual" />
      </div>
    </div>
  </PageSection>
</template>
