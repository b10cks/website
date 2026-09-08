<script setup lang="ts">
import type { B10cksItem } from './types'

type B10cksWhatsNewPill = B10cksItem

defineProps<{ block: B10cksWhatsNewPill }>()

const { locale } = useI18n()
const { entries } = await useChangelogEntries()
const { t } = await useB10cksTranslations()
const latest = computed(() => entries.value?.[0] ?? null)
</script>

<template>
  <NuxtLink
    v-if="latest"
    v-editable="block"
    :to="`/${locale}/${latest.full_slug}`"
    class="group inline-flex w-fit max-w-full items-center gap-3 justify-self-center rounded-full border border-border bg-card py-1.5 pr-4 pl-1.5 transition-colors duration-300 ease-butter hover:border-border-strong focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
  >
    <span
      class="shrink-0 rounded-full bg-accent/20 px-2.5 py-0.5 font-mono text-xs tracking-wider text-accent uppercase"
    >
      {{ t('whatsNew.label', "What's new") }}
    </span>
    <span
      class="truncate text-sm text-foreground transition-colors duration-300 ease-butter group-hover:text-primary"
    >
      {{ latest.content.title }}
    </span>
    <Icon
      name="lucide:arrow-right"
      aria-hidden="true"
      class="size-4 shrink-0 text-muted-foreground transition-transform duration-300 ease-butter group-hover:translate-x-1"
    />
  </NuxtLink>
</template>
