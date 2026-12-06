<script setup lang="ts">
/**
 * The visual editor: a live page with the selected block, and that block's fields. Side by side
 * from 28rem; below that the selected block sits above its title field and the publish button.
 */
const { t } = await useB10cksTranslations()
const headline = t('visual.editor.headline', 'Built for the way teams write.')
</script>

<template>
  <div class="grid h-full grid-rows-[auto_1fr] @md:grid-cols-[1fr_40%] @md:grid-rows-1">
    <div
      class="relative flex flex-col gap-3 overflow-hidden border-line p-4 @max-md:border-b @md:border-r"
    >
      <div class="hidden items-center gap-2 @md:flex">
        <span class="size-2 rounded-xs bg-raised-3" />
        <span class="h-1.5 w-10 rounded-full bg-raised-3" />
        <span class="ml-auto h-1.5 w-6 rounded-full bg-raised-3" />
        <span class="h-1.5 w-6 rounded-full bg-raised-3" />
      </div>
      <div class="selected relative mt-2.5 rounded-sm p-3 @md:mt-2">
        <span
          class="absolute -top-2.5 left-2 rounded-xs bg-brand px-1.5 py-0.5 text-[11px] leading-none font-[560] text-canvas"
          >{{ t('visual.editor.block_hero', 'Hero') }}</span
        >
        <p
          class="text-[1.4em] leading-[1.05] font-[560] tracking-[-0.03em] text-ink @md:text-[1.5em] @lg:text-[1.65em]"
        >
          {{ headline
          }}<span
            class="ml-px inline-block h-[0.9em] w-px translate-y-0.5 animate-caret bg-brand-bright"
          />
        </p>
        <div class="mt-2.5 flex flex-col gap-1.5">
          <span class="h-1.5 w-[92%] rounded-full bg-raised-3" />
          <span class="h-1.5 w-[70%] rounded-full bg-raised-3" />
        </div>
        <div class="mt-3 flex gap-1.5">
          <span class="h-5 w-16 rounded-xs bg-ink/90" />
          <span class="h-5 w-14 rounded-xs border border-line-strong" />
        </div>
      </div>
      <div
        class="hidden grid-cols-3 gap-2 rounded-sm border border-dashed border-line-strong p-2 @md:grid"
      >
        <span
          v-for="n in 3"
          :key="n"
          class="flex h-12 flex-col justify-end gap-1 rounded-xs bg-raised-2 p-1.5"
        >
          <span class="h-1 w-3/4 rounded-full bg-raised-3" />
          <span class="h-1 w-1/2 rounded-full bg-raised-3" />
        </span>
      </div>
    </div>
    <div class="flex flex-col gap-3 bg-sunken/40 p-4">
      <div class="flex items-center gap-1.5 text-ink">
        <Icon
          name="lucide:panel-top"
          class="size-3.5 text-brand-bright"
        />
        <span class="font-[540]">{{ t('visual.editor.block_hero', 'Hero') }}</span>
        <span class="ml-auto text-[11px] text-ink-mute">{{
          t('visual.editor.autosaved', 'Saved')
        }}</span>
      </div>
      <span class="flex flex-col gap-1">
        <span class="text-[11px] text-ink-mute">{{ t('visual.editor.field_title', 'Title') }}</span>
        <span
          class="truncate rounded-xs border border-brand/60 bg-raised px-2 py-1.5 text-ink shadow-[0_0_0_3px_oklch(0.7_0.155_247/15%)]"
          >{{ headline }}</span
        >
      </span>
      <span class="hidden flex-col gap-1 @md:flex">
        <span class="text-[11px] text-ink-mute">{{ t('visual.editor.field_lead', 'Lead') }}</span>
        <span
          class="flex flex-col gap-1.5 rounded-xs border border-line-strong bg-raised px-2 py-2.5"
        >
          <span class="h-1 w-full rounded-full bg-raised-3" />
          <span class="h-1 w-4/5 rounded-full bg-raised-3" />
        </span>
      </span>
      <span class="hidden flex-col gap-1 @md:flex">
        <span class="text-[11px] text-ink-mute">{{
          t('visual.editor.field_layout', 'Layout')
        }}</span>
        <span class="grid grid-cols-2 rounded-xs border border-line-strong p-0.5 text-center">
          <span class="rounded-[3px] bg-raised-3 py-0.5 text-ink">{{
            t('visual.editor.layout_split', 'Split')
          }}</span>
          <span class="py-0.5 text-ink-soft">{{ t('visual.editor.layout_center', 'Center') }}</span>
        </span>
      </span>
      <span
        class="mt-auto flex h-7 shrink-0 items-center justify-center rounded-xs bg-ink font-[560] text-canvas"
        >{{ t('visual.editor.publish', 'Publish') }}</span
      >
    </div>
  </div>
</template>

<style scoped>
/* The selection ring pulses through an overlay's opacity, so the motion stays on the compositor. */
.selected {
  outline: 1px solid oklch(0.7 0.155 247 / 55%);
  outline-offset: 0;
  background: oklch(0.7 0.155 247 / 5%);
}

.selected::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: 0 0 0 1px var(--color-brand);
  pointer-events: none;
  animation: select 3.2s var(--ease-in-out) infinite;
}

@keyframes select {
  50% {
    opacity: 0;
  }
}
</style>
