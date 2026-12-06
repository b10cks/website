<script setup lang="ts">
/** Links to the newest changelog entry. Renders nothing while there is none. */
const { locale } = useI18n()
const { t } = await useB10cksTranslations()
const { entries } = await useChangelogEntries()

const latest = computed(() => entries.value?.[0])
</script>

<template>
  <NuxtLink
    v-if="latest"
    :to="contentPath(locale, latest.full_slug)"
    class="group/pill inline-flex h-8 max-w-full items-center gap-2.5 rounded-md border border-line-strong bg-raised/60 pr-3 pl-1 text-sm backdrop-blur-sm transition-colors duration-300 hover:border-line-bright hover:bg-raised"
  >
    <span
      class="inline-flex h-6 items-center gap-1.5 rounded-sm bg-brand/15 px-2 text-xs font-[540] text-brand-bright"
    >
      <span class="relative flex size-1.5">
        <span class="absolute inset-0 animate-ping rounded-full bg-brand-bright opacity-60" />
        <span class="relative size-1.5 rounded-full bg-brand-bright" />
      </span>
      {{ t('labels.whats_new', 'New') }}
    </span>
    <span class="truncate text-ink-soft group-hover/pill:text-ink">{{ latest.content.title }}</span>
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      aria-hidden="true"
      class="size-3.5 shrink-0 text-ink-mute transition-transform duration-300 ease-spring group-hover/pill:translate-x-0.5"
    >
      <path d="M3 8h10m-4-4 4 4-4 4" />
    </svg>
  </NuxtLink>
</template>
