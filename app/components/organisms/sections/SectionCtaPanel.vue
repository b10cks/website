<script setup lang="ts">
import type { B10cksCtaPanel } from '~/b10cks/types'

/** Closing call to action beside the b10cks mark assembling on a tiled floor. */
defineProps<{ block: B10cksCtaPanel }>()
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
    <div class="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
      <SectionIntro
        :block-id="block.id"
        :eyebrow="block.eyebrow"
        :title="block.title"
        :lead="block.lead"
        size="title"
      >
        <ActionRow :actions="block.actions" />
      </SectionIntro>
      <div class="relative mx-auto w-full max-w-[420px]">
        <IsoBlocks :floor="1" />
      </div>
    </div>
  </PageSection>
</template>
