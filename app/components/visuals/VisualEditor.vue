<script setup lang="ts">
/** The visual editor: a live page on the left, the selected block's fields on the right. */
const { t } = await useB10cksTranslations()
const headline = t('visual.editor.headline', 'Built for the way teams write.')
</script>

<template>
  <div class="grid h-full grid-cols-[1fr_38%] text-[11px] leading-tight">
    <div class="relative flex flex-col gap-3 overflow-hidden border-r border-line p-4">
      <div class="flex items-center gap-2 text-ink-faint">
        <span class="size-2 rounded-xs bg-raised-3" />
        <span class="h-1.5 w-10 rounded-full bg-raised-3" />
        <span class="ml-auto h-1.5 w-6 rounded-full bg-raised-3" />
        <span class="h-1.5 w-6 rounded-full bg-raised-3" />
      </div>
      <div class="selected relative mt-2 rounded-sm p-3">
        <span
          class="absolute -top-2.5 left-2 rounded-xs bg-brand px-1.5 py-0.5 text-[9px] font-[560] text-canvas"
          >{{ t('visual.editor.block_hero', 'Hero') }}</span
        >
        <p class="text-[17px] leading-[1.05] font-[560] tracking-[-0.03em] text-ink">
          {{ headline }}<span class="ml-px inline-block h-[15px] w-px translate-y-0.5 animate-caret bg-brand-bright" />
        </p>
        <div class="mt-2.5 flex flex-col gap-1.5">
          <span class="h-1.5 w-[92%] rounded-full bg-raised-3" />
          <span class="h-1.5 w-[70%] rounded-full bg-raised-3" />
        </div>
        <div class="mt-3 flex gap-1.5">
          <span class="h-4 w-14 rounded-xs bg-ink/90" />
          <span class="h-4 w-12 rounded-xs border border-line-strong" />
        </div>
      </div>
      <div class="grid grid-cols-3 gap-2 rounded-sm border border-dashed border-line-strong p-2">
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
    <div class="flex flex-col gap-3 bg-sunken/40 p-3.5">
      <div class="flex items-center gap-1.5 text-ink">
        <Icon
          name="lucide:panel-top"
          class="size-3 text-brand-bright"
        />
        <span class="font-[540]">{{ t('visual.editor.block_hero', 'Hero') }}</span>
        <span class="ml-auto text-[9px] text-ink-faint">{{ t('visual.editor.autosaved', 'Saved') }}</span>
      </div>
      <label class="flex flex-col gap-1">
        <span class="text-ink-mute">{{ t('visual.editor.field_title', 'Title') }}</span>
        <span class="rounded-xs border border-brand/60 bg-raised px-2 py-1.5 text-ink shadow-[0_0_0_3px_oklch(0.7_0.155_247/15%)]">{{
          headline
        }}</span>
      </label>
      <label class="flex flex-col gap-1">
        <span class="text-ink-mute">{{ t('visual.editor.field_lead', 'Lead') }}</span>
        <span class="flex flex-col gap-1 rounded-xs border border-line-strong bg-raised px-2 py-2">
          <span class="h-1 w-full rounded-full bg-raised-3" />
          <span class="h-1 w-4/5 rounded-full bg-raised-3" />
        </span>
      </label>
      <div class="flex flex-col gap-1">
        <span class="text-ink-mute">{{ t('visual.editor.field_layout', 'Layout') }}</span>
        <span class="grid grid-cols-2 rounded-xs border border-line-strong p-0.5 text-center text-[10px]">
          <span class="rounded-[3px] bg-raised-3 py-0.5 text-ink">{{ t('visual.editor.layout_split', 'Split') }}</span>
          <span class="py-0.5 text-ink-mute">{{ t('visual.editor.layout_center', 'Center') }}</span>
        </span>
      </div>
      <span class="mt-auto flex h-6 items-center justify-center rounded-xs bg-ink text-[10px] font-[560] text-canvas">{{
        t('visual.editor.publish', 'Publish')
      }}</span>
    </div>
  </div>
</template>

<style scoped>
.selected {
  outline: 1px solid var(--color-brand);
  outline-offset: 0;
  background: oklch(0.7 0.155 247 / 5%);
  animation: select 3.2s var(--ease-in-out) infinite;
}

@keyframes select {
  50% {
    outline-color: oklch(0.7 0.155 247 / 55%);
  }
}
</style>
