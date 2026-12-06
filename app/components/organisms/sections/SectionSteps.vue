<script setup lang="ts">
import type { B10cksSteps } from '~/b10cks/types'

/** A numbered sequence; the connecting line draws itself as the section enters the viewport. */
defineProps<{ block: B10cksSteps }>()
</script>

<template>
  <PageSection v-editable="block">
    <SectionIntro
      :block-id="block.id"
      :eyebrow="block.eyebrow"
      :title="block.title"
      :lead="block.lead"
    />
    <ol
      v-reveal
      class="steps relative mt-16 grid gap-10 md:mt-20 md:gap-8"
      :style="{ gridTemplateColumns: `repeat(auto-fit, minmax(220px, 1fr))` }"
    >
      <span
        aria-hidden="true"
        class="steps-line absolute top-[15px] right-0 left-4 hidden h-px origin-left bg-gradient-to-r from-brand via-line-strong to-transparent md:block"
      />
      <li
        v-for="(step, i) in block.items"
        :key="step.id"
        v-editable="step"
        class="reveal-item relative flex flex-col gap-3"
        :style="{ '--i': i + 1 }"
      >
        <span
          class="relative grid size-8 place-items-center rounded-full border border-line-strong bg-canvas text-sm font-[560] text-ink tabular-nums"
          aria-hidden="true"
        >
          {{ i + 1 }}
        </span>
        <h3 class="mt-3 text-[1.125rem] font-[540] tracking-[-0.015em] text-ink">
          {{ step.title }}
        </h3>
        <p
          v-if="step.body"
          class="text-[0.9375rem] leading-relaxed text-ink-mute"
        >
          {{ step.body }}
        </p>
        <code
          v-if="step.command"
          class="mt-1 max-w-full self-start overflow-x-auto rounded-sm border border-line bg-sunken px-2.5 py-1.5 font-mono text-xs whitespace-nowrap text-ink-soft"
          >{{ step.command }}</code
        >
      </li>
    </ol>
  </PageSection>
</template>

<style scoped>
:root[data-js] .steps[data-reveal='out'] .steps-line {
  transform: scaleX(0);
}

.steps[data-reveal='in'] .steps-line {
  transform: scaleX(1);
  transition: transform 1.6s var(--ease-out) 0.2s;
}
</style>
