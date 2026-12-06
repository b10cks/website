<script setup lang="ts">
/** Field-level translation: each field shows its value per language and what it inherits. */
const { t } = await useB10cksTranslations()

const rows = computed(() => [
  {
    field: t('visual.editor.field_title', 'Title'),
    values: [
      { lang: 'EN', text: 'Built for the way teams write.' },
      { lang: 'DE', text: 'Gebaut für die Art, wie Teams schreiben.' },
    ],
  },
  {
    field: t('visual.locales.field_button', 'Button'),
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
  <div class="flex h-full flex-col gap-3 p-4 text-[11px]">
    <div class="flex items-center gap-2">
      <span class="flex rounded-xs border border-line-strong p-0.5">
        <span class="rounded-[3px] bg-raised-3 px-2 py-0.5 text-ink">EN</span>
        <span class="px-2 py-0.5 text-ink-mute">DE</span>
      </span>
      <span class="ml-auto flex items-center gap-1.5 text-ink-mute">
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
        {{ t('visual.locales.complete', '2 of 2 languages complete') }}
      </span>
    </div>
    <div class="flex flex-1 flex-col gap-2">
      <div
        v-for="row in rows"
        :key="row.field"
        class="panel !rounded-md p-2.5"
      >
        <span class="mb-1.5 block text-ink-mute">{{ row.field }}</span>
        <div class="grid gap-1">
          <span
            v-for="value in row.values"
            :key="value.lang"
            class="flex items-center gap-2"
          >
            <span class="w-5 shrink-0 text-[9px] font-[560] text-ink-faint">{{ value.lang }}</span>
            <span
              :class="[
                'min-w-0 flex-1 truncate rounded-xs px-1.5 py-1',
                value.inherited
                  ? 'flex items-center gap-1 border border-dashed border-line-strong text-ink-faint'
                  : 'bg-raised-2 text-ink-soft',
              ]"
            >
              <Icon
                v-if="value.inherited"
                name="lucide:corner-down-right"
                class="size-2.5"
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
