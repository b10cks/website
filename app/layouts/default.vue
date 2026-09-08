<script setup lang="ts">
import type { B10cksConfig } from '~/b10cks/types'
const { locale } = useI18n()
const { useB10cksConfig } = useB10cksApi()

const { config } = await useB10cksConfig<B10cksConfig>({ language_iso: locale.value })

provide('config', config)
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <PageFrame />
    <AppHeader />
    <slot />
    <AppFooter class="mt-auto" />
  </div>
</template>
