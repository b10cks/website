<script setup lang="ts">
import type { B10cksConfig } from '~/b10cks/types'

const { locale } = useI18n()
const route = useRoute()
const { useB10cksConfig } = useB10cksApi()

// Draft previews (`?b10cks_vid=draft`) show the draft menu and footer too
const vid = typeof route.query.b10cks_vid === 'string' ? route.query.b10cks_vid : 'published'
const { config } = await useB10cksConfig<B10cksConfig>({ language_iso: locale.value, vid })
provide('config', config)

const { t } = await useB10cksTranslations()
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#main"
      class="sr-only z-[60] rounded-md border border-line-strong bg-raised px-4 py-3 text-sm text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >{{ t('a11y.skip_to_content', 'Skip to content') }}</a
    >
    <SiteHeader />
    <slot />
    <SiteFooter />
  </div>
</template>
