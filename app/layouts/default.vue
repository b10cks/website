<script setup lang="ts">
import type { B10cksConfig } from '~/b10cks/types'
const { locale } = useI18n()
const { useB10cksConfig } = useB10cksApi()

const { config } = await useB10cksConfig<B10cksConfig>({ language_iso: locale.value })

provide('config', config)

const { t } = await useB10cksTranslations()
const { chosen, current } = useTheme()

useHead({
  htmlAttrs: { 'data-theme': () => chosen.value ?? undefined },
  meta: [
    { name: 'theme-color', content: () => (current.value === 'dark' ? '#0b0b0d' : '#fbfbfa') },
  ],
})
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#main"
      class="sr-only z-50 border border-border-strong bg-background px-4 py-3 text-sm text-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >{{ t('a11y.skip_to_content', 'Skip to content') }}</a
    >
    <PageFrame />
    <AppHeader />
    <slot />
    <AppFooter class="mt-auto" />
  </div>
</template>
