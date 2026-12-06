<script setup lang="ts">
/** Version history: a timeline of saves next to a field-level diff of the selected version. */
const { t } = await useB10cksTranslations()

const versions = computed(() => [
  { label: t('visual.versions.draft', 'Draft'), meta: t('visual.versions.now', 'just now'), state: 'draft' },
  { label: t('visual.versions.scheduled', 'Scheduled'), meta: 'Mon 09:00', state: 'scheduled' },
  { label: 'v14', meta: t('visual.versions.published', 'Published'), state: 'live' },
  { label: 'v13', meta: '2d', state: 'old' },
])
</script>

<template>
  <div class="grid h-full grid-cols-[38%_1fr] text-[11px]">
    <ol class="relative flex flex-col gap-3 border-r border-line p-4">
      <span
        class="absolute top-6 bottom-6 left-[21px] w-px bg-line-strong"
        aria-hidden="true"
      />
      <li
        v-for="(version, i) in versions"
        :key="version.label"
        :class="['relative flex items-center gap-2.5', i === 0 && 'text-ink']"
      >
        <span
          :class="[
            'relative z-1 size-[11px] shrink-0 rounded-full border-2 border-canvas',
            {
              draft: 'bg-brand shadow-[0_0_0_3px_oklch(0.7_0.155_247/25%)]',
              scheduled: 'bg-hue-amber',
              live: 'bg-hue-green',
              old: 'bg-raised-3',
            }[version.state],
          ]"
        />
        <span class="flex flex-col">
          <span :class="i === 0 ? 'font-[540] text-ink' : 'text-ink-soft'">{{ version.label }}</span>
          <span class="text-[9px] text-ink-faint">{{ version.meta }}</span>
        </span>
      </li>
    </ol>
    <div class="flex flex-col gap-2 p-4 font-mono text-[10px]">
      <span class="mb-1 font-sans text-[11px] text-ink-mute">{{ t('visual.versions.changes', 'Changes to v14') }}</span>
      <span class="rounded-xs bg-hue-rose/10 px-2 py-1 text-hue-rose line-through decoration-hue-rose/50">title: Content for everyone.</span>
      <span class="rounded-xs bg-hue-green/10 px-2 py-1 text-hue-green">title: Content for every team.</span>
      <span class="px-2 py-1 text-ink-faint">lead: unchanged</span>
      <span class="rounded-xs bg-hue-green/10 px-2 py-1 text-hue-green">+ actions[1]: Book a demo</span>
      <span class="mt-auto flex gap-1.5 font-sans">
        <span class="flex h-6 flex-1 items-center justify-center rounded-xs border border-line-strong text-ink-soft">{{
          t('visual.versions.restore', 'Restore')
        }}</span>
        <span class="flex h-6 flex-1 items-center justify-center rounded-xs bg-ink font-[560] text-canvas">{{
          t('visual.editor.publish', 'Publish')
        }}</span>
      </span>
    </div>
  </div>
</template>
