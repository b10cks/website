<script setup lang="ts">
/**
 * Field-level translation: each field shows its value per language and what it inherits. The
 * sample values are per language by nature, so they stay as written; the picker marks the reader's
 * locale. The button row only shows from 32rem, so the inherited image stays in view on narrow
 * stages, where long values wrap onto a second line.
 */
const { t } = await useB10cksTranslations()
const { locale } = useI18n()

interface LocaleRow {
  field: string
  optional?: boolean
  values: Array<{ lang: string; text: string; inherited?: boolean }>
}

const rows = computed<LocaleRow[]>(() => [
  {
    field: t('visual.editor.field_title', 'Title'),
    values: [
      { lang: 'EN', text: 'Built for the way teams write.' },
      { lang: 'DE', text: 'Gebaut für die Art, wie Teams schreiben.' },
    ],
  },
  {
    field: t('visual.locales.field_button', 'Button'),
    optional: true,
    values: [
      { lang: 'EN', text: 'Start free' },
      { lang: 'DE', text: 'Kostenlos starten' },
    ],
  },
  {
    field: t('visual.locales.field_image', 'Image'),
    values: [
      { lang: 'EN', text: 'hero-workspace.avif' },
      { lang: 'DE', text: t('visual.locales.inherited', 'Inherited from EN'), inherited: true },
    ],
  },
])
</script>

<template>
  <div class="flex h-full flex-col gap-3 p-4">
    <div class="flex items-center gap-2">
      <span class="flex rounded-xs border border-line-strong p-0.5">
        <span
          v-for="lang in ['en', 'de']"
          :key="lang"
          :class="[
            'rounded-[3px] px-2 py-0.5 uppercase',
            lang === locale ? 'bg-raised-3 text-ink' : 'text-ink-soft',
          ]"
          >{{ lang }}</span
        >
      </span>
      <span class="ml-auto flex min-w-0 items-center gap-1.5 text-ink-soft">
        <span class="relative grid size-3.5 place-items-center">
          <svg
            viewBox="0 0 16 16"
            class="size-3.5 -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="8"
              cy="8"
              r="6"
              fill="none"
              stroke="oklch(1 0 0 / 12%)"
              stroke-width="2"
            />
            <circle
              cx="8"
              cy="8"
              r="6"
              fill="none"
              stroke="var(--color-hue-green)"
              stroke-width="2"
              stroke-dasharray="37.7"
              stroke-dashoffset="0"
              class="progress"
            />
          </svg>
        </span>
        <span class="line-clamp-2 leading-tight">{{
          t('visual.locales.complete', '2 of 2 languages complete')
        }}</span>
      </span>
    </div>
    <div class="flex flex-1 flex-col gap-2">
      <div
        v-for="row in rows"
        :key="row.field"
        :class="['panel !rounded-md p-2.5', row.optional && 'hidden @lg:block']"
      >
        <span class="mb-1.5 block text-[11px] text-ink-mute">{{ row.field }}</span>
        <div class="grid grid-cols-1 gap-1">
          <span
            v-for="value in row.values"
            :key="value.lang"
            class="flex items-center gap-2"
          >
            <span class="w-6 shrink-0 text-[11px] font-[560] text-ink-mute">{{ value.lang }}</span>
            <span
              :class="[
                'min-w-0 flex-1 rounded-xs px-1.5 py-1 leading-tight',
                value.inherited
                  ? 'flex items-center gap-1 truncate border border-dashed border-line-strong text-ink-mute'
                  : 'line-clamp-2 bg-raised-2 text-ink',
              ]"
            >
              <Icon
                v-if="value.inherited"
                name="lucide:corner-down-right"
                class="size-3 shrink-0"
              />{{ value.text }}</span
            >
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.progress {
  animation: fill 2.2s var(--ease-out) both;
}

@keyframes fill {
  from {
    stroke-dashoffset: 37.7;
  }
}
</style>
