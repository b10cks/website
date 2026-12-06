<script setup lang="ts">
import type { B10cksCodeShowcase } from '~/b10cks/types'

defineProps<{ block: B10cksCodeShowcase }>()
</script>

<template>
  <PageSection v-editable="block">
    <div class="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <SectionIntro
        :block-id="block.id"
        :eyebrow="block.eyebrow"
        :title="block.title"
        :lead="block.lead"
      >
        <ActionRow :actions="block.actions" />
      </SectionIntro>
      <div
        v-if="block.tabs?.length"
        v-reveal
        class="reveal-item relative min-w-0"
      >
        <div
          aria-hidden="true"
          class="absolute inset-x-0 -inset-y-10 -z-1 rounded-full bg-[radial-gradient(closest-side,oklch(0.7_0.155_247/10%),transparent)] sm:-inset-10"
        />
        <CodeWindow :files="block.tabs" />
      </div>
    </div>
  </PageSection>
</template>
