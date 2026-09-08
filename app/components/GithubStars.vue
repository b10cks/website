<script setup lang="ts">
interface GithubStarsResponse {
  stars: number
}

const { githubRepo } = useRuntimeConfig().public
const repoUrl = `https://github.com/${githubRepo}`

const { t } = await useB10cksTranslations()

const { data } = useFetch<GithubStarsResponse>('/api/github/stars', { lazy: true })

const formatted = computed(() => {
  const stars = data.value?.stars
  if (stars == null) return ''
  return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 })
    .format(stars)
    .toLowerCase()
})

const label = computed(() =>
  formatted.value
    ? t('header.github_stars_count', '{count} stars on GitHub — view the b10cks repository', {
        count: formatted.value,
      })
    : t('header.github_stars', 'View the b10cks repository on GitHub')
)
</script>

<template>
  <NuxtLink
    :to="repoUrl"
    target="_blank"
    rel="noopener"
    :aria-label="label"
    class="group inline-flex items-center gap-2 text-foreground transition-colors duration-200 ease-butter hover:text-primary"
  >
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      class="size-4 shrink-0"
    >
      <path
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
      />
    </svg>
    <span
      aria-hidden="true"
      :class="[
        'inline-block min-w-[4ch] font-mono text-xs tracking-wider tabular-nums',
        'transition-opacity duration-300 ease-butter',
        formatted ? 'opacity-100' : 'opacity-0',
      ]"
      >{{ formatted }}</span
    >
  </NuxtLink>
</template>
