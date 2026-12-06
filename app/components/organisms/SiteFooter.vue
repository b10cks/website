<script setup lang="ts">
import { marked } from 'marked'

import type { B10cksConfig } from '~/b10cks/types'
import getSocialImage from '~/utils/socialLogos'

/**
 * Footer: mark and statement, link columns from the CMS, a bottom row with copyright, the links
 * no column already holds (such as the status page), hosting note and language switch, and a
 * quiet giant mark.
 */
const config = inject<Ref<B10cksConfig>>('config')
const toContent = useContentPath()
const { t } = await useB10cksTranslations()
const toLink = useB10cksLink()

const year = String(new Date().getFullYear())
/** `copyright` is inline markdown with a `{year}` placeholder. */
const copyright = computed(() =>
  config?.value?.copyright
    ? marked.parseInline(config.value.copyright.replaceAll('{year}', year), { async: false })
    : ''
)
const columnTargets = computed(
  () =>
    new Set(
      config?.value?.footerMenu?.flatMap(
        (menu) => menu.items?.map((item) => toLink(item.link)?.to) ?? []
      )
    )
)
const bottomLinks = computed(
  () =>
    config?.value?.footerLinks?.flatMap((item) => {
      const link = toLink(item.link)
      return link && !columnTargets.value.has(link.to)
        ? [{ id: item.id, label: item.label, ...link }]
        : []
    }) ?? []
)
const socialLinks = computed(
  () =>
    config?.value?.socialLinks
      ?.split('\n')
      .map((url) => url.trim())
      .filter(Boolean)
      .map(getSocialImage) ?? []
)
</script>

<template>
  <footer
    v-editable="config"
    class="rails relative overflow-hidden"
  >
    <PageSection
      as="div"
      pad="none"
    >
      <div class="grid gap-14 py-16 md:py-24 lg:grid-cols-[0.8fr_2.6fr]">
        <div class="flex flex-col items-start gap-6">
          <NuxtLink
            :to="toContent('home')"
            :aria-label="t('a11y.home', 'b10cks home')"
            class="-m-2 grid size-10 place-items-center rounded-sm"
          >
            <BrandMark />
          </NuxtLink>
          <p
            v-if="config?.footerText"
            class="max-w-[34ch] text-[0.9375rem] leading-relaxed text-ink-mute"
          >
            {{ config.footerText }}
          </p>
          <ul
            v-if="socialLinks.length"
            class="flex gap-1"
            :aria-label="config?.socialHeader"
          >
            <li
              v-for="social in socialLinks"
              :key="social.url"
            >
              <NuxtLink
                :to="social.url"
                target="_blank"
                rel="noopener"
                :aria-label="social.name"
                class="grid size-9 place-items-center rounded-sm text-ink-mute transition-colors duration-200 hover:bg-raised hover:text-ink"
              >
                <component
                  :is="social.icon"
                  v-if="social.icon"
                  class="size-4"
                  aria-hidden="true"
                />
              </NuxtLink>
            </li>
          </ul>
        </div>
        <nav
          :aria-label="t('a11y.footer_navigation', 'Footer')"
          class="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none"
        >
          <div
            v-for="menu in config?.footerMenu"
            :key="menu.id"
            class="flex min-w-0 flex-col gap-4"
          >
            <p class="text-sm font-[540] text-ink">{{ menu.header }}</p>
            <ul class="flex flex-col gap-2.5">
              <li
                v-for="item in menu.items"
                :key="item.id"
              >
                <NuxtLink
                  v-if="toLink(item.link)"
                  :to="toLink(item.link)!.to"
                  :target="toLink(item.link)!.target"
                  class="text-[0.9375rem] hyphens-auto text-ink-mute transition-colors duration-200 [hyphenate-limit-chars:10_4_4] hover:text-ink"
                >
                  {{ item.label }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </PageSection>

    <PageSection
      as="div"
      pad="none"
    >
      <div class="flex flex-wrap items-center gap-x-8 gap-y-4 py-6 text-sm text-ink-mute">
        <span
          v-if="copyright"
          v-editable-field="{ id: config?.id, field: 'copyright' }"
          class="[&_a]:transition-colors [&_a]:duration-200 [&_a:hover]:text-ink"
          v-html="copyright"
        />
        <ul
          v-if="bottomLinks.length"
          class="flex flex-wrap gap-x-6 gap-y-2"
        >
          <li
            v-for="item in bottomLinks"
            :key="item.id"
          >
            <NuxtLink
              :to="item.to"
              :target="item.target"
              class="transition-colors duration-200 hover:text-ink"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
        <div class="flex flex-wrap items-center gap-x-6 gap-y-4 sm:ml-auto">
          <span class="flex items-center gap-2">
            <span class="relative flex size-2">
              <span class="absolute inset-0 animate-ping rounded-full bg-hue-green opacity-50" />
              <span class="relative size-2 rounded-full bg-hue-green" />
            </span>
            {{ t('footer.made_in', 'Built in the EU, hosted in the EU or US') }}
          </span>
          <LocaleSwitch :label="t('a11y.language_footer', 'Language in the footer')" />
        </div>
      </div>
    </PageSection>

    <div
      aria-hidden="true"
      class="frame pointer-events-none relative -mb-[6vw] flex justify-center pt-6 select-none xl:-mb-[80px]"
    >
      <BrandMark
        class="[mask-image:linear-gradient(black,transparent_75%)] text-[11vw] text-raised-3 [shape-rendering:crispEdges] xl:text-[150px]"
      />
    </div>
  </footer>
</template>
