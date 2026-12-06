<script setup lang="ts">
/**
 * Version history: a timeline of saves next to a field-level diff of the selected version. Below
 * 28rem the timeline turns into a row of the draft and the published version above the diff.
 */
const { t } = await useB10cksTranslations()
const { localeProperties } = useI18n()
const language = computed(() => localeProperties.value.language || 'en-US')

/** A fixed Monday morning, so the scheduled slot reads the same on server and client. */
const SCHEDULED = new Date(2027, 0, 4, 9, 0)

const scheduled = computed(() =>
  new Intl.DateTimeFormat(language.value, {
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(SCHEDULED)
)
const twoDaysAgo = computed(() =>
  new Intl.RelativeTimeFormat(language.value, { numeric: 'auto', style: 'narrow' }).format(
    -2,
    'day'
  )
)

const versions = computed(() => [
  {
    label: t('visual.versions.draft', 'Draft'),
    meta: t('visual.versions.now', 'just now'),
    state: 'draft',
  },
  { label: t('visual.versions.scheduled', 'Scheduled'), meta: scheduled.value, state: 'scheduled' },
  { label: 'v14', meta: t('visual.versions.published', 'Published'), state: 'live' },
  { label: 'v13', meta: twoDaysAgo.value, state: 'old' },
])
</script>

<template>
  <div
    class="grid h-full grid-cols-1 grid-rows-[auto_1fr] @md:grid-cols-[36%_minmax(0,1fr)] @md:grid-rows-1"
  >
    <ol
      class="relative flex gap-4 border-line p-4 @max-md:border-b @md:flex-col @md:gap-3.5 @md:border-r"
    >
      <span
        class="absolute top-6 bottom-6 left-[21px] hidden w-px bg-line-strong @md:block"
        aria-hidden="true"
      />
      <li
        v-for="(version, i) in versions"
        :key="version.label"
        :class="['relative flex min-w-0 items-center gap-2.5', i % 2 && '@max-md:hidden']"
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
        <span class="flex min-w-0 flex-col">
          <span :class="['truncate', i === 0 ? 'font-[540] text-ink' : 'text-ink-soft']">{{
            version.label
          }}</span>
          <span class="truncate text-[11px] text-ink-mute">{{ version.meta }}</span>
        </span>
      </li>
    </ol>
    <div class="flex min-w-0 flex-col gap-2 p-4 font-mono text-[11px] @lg:text-[12px]">
      <span class="mb-1 font-sans text-[12px] text-ink-soft @lg:text-[13px]">{{
        t('visual.versions.changes', 'Changes to v14')
      }}</span>
      <span
        class="rounded-xs bg-hue-rose/10 px-2 py-1 text-hue-rose line-through decoration-hue-rose/50"
        >title: {{ t('visual.versions.old_title', 'Content for everyone.') }}</span
      >
      <span class="rounded-xs bg-hue-green/10 px-2 py-1 text-hue-green"
        >title: {{ t('visual.versions.new_title', 'Content for every team.') }}</span
      >
      <span class="px-2 py-1 text-ink-mute"
        >lead: {{ t('visual.versions.unchanged', 'unchanged') }}</span
      >
      <span class="rounded-xs bg-hue-green/10 px-2 py-1 text-hue-green"
        >+ actions[1]: {{ t('visual.versions.new_action', 'Book a demo') }}</span
      >
      <span class="mt-auto flex gap-1.5 font-sans text-[12px] @lg:text-[13px]">
        <span
          class="flex h-7 flex-1 items-center justify-center rounded-xs border border-line-strong text-ink-soft"
          >{{ t('visual.versions.restore', 'Restore') }}</span
        >
        <span
          class="flex h-7 flex-1 items-center justify-center rounded-xs bg-ink font-[560] text-canvas"
          >{{ t('visual.editor.publish', 'Publish') }}</span
        >
      </span>
    </div>
  </div>
</template>
