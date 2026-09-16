<script setup lang="ts">
const { current, toggle } = useTheme()
const { t } = await useB10cksTranslations()

const label = computed(() =>
  current.value === 'dark'
    ? t('header.theme_light', 'Switch to light theme')
    : t('header.theme_dark', 'Switch to dark theme')
)
</script>

<template>
  <button
    type="button"
    :aria-label="label"
    :title="label"
    class="grid size-9 cursor-pointer place-items-center rounded-[2px] border border-border text-foreground transition-colors duration-300 ease-butter hover:border-[var(--color-mark)] hover:bg-elevated hover:text-primary focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
    @click="toggle"
  >
    <Icon
      :name="current === 'dark' ? 'lucide:sun' : 'lucide:moon'"
      class="size-[18px]"
      aria-hidden="true"
    />
  </button>
</template>
