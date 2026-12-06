<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

/**
 * Switches between English and German. Links to the translated page when the CMS has one,
 * otherwise to the other language's home page. `label` names the landmark; each instance on a
 * page needs its own.
 */
defineProps<{ label: string }>()

const { locale, locales } = useI18n()
const toContent = useContentPath()
const content = inject<Ref<IBContent | null>>('content', ref(null))

const targets = computed(() =>
  locales.value.map((entry) => {
    const code = typeof entry === 'string' ? entry : entry.code
    const translation = content.value?.translations?.find((item) => item.language_iso === code)
    const slug = code === locale.value ? content.value?.full_slug : translation?.full_slug
    return {
      code,
      active: code === locale.value,
      to: toContent(slug, code),
      name: typeof entry === 'string' ? entry : (entry.name ?? code),
    }
  })
)
</script>

<template>
  <nav
    :aria-label="label"
    class="flex h-8 items-center rounded-sm border border-line p-0.5 text-xs font-[540]"
  >
    <NuxtLink
      v-for="target in targets"
      :key="target.code"
      :to="target.to"
      :hreflang="target.code"
      :lang="target.code"
      :aria-current="target.active ? 'true' : undefined"
      :aria-label="target.name"
      :class="[
        'grid h-full min-w-8 place-items-center rounded-[4px] px-1.5 uppercase transition-colors duration-200',
        target.active ? 'bg-raised-3 text-ink' : 'text-ink-mute hover:text-ink',
      ]"
    >
      {{ target.code }}
    </NuxtLink>
  </nav>
</template>
