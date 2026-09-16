<script lang="ts" setup>
import Logo from '~/assets/logo.svg?component'
import type { B10cksConfig } from '~/b10cks/types'
import getSocialImage from '~/utils/socialLogos'
const { locale } = useI18n()

const config = inject<Ref<B10cksConfig>>('config')

const year = computed(() => new Date().getFullYear())

const socialLinks = computed(() => {
  return config.value?.socialLinks?.split('\n').map((url) => {
    return getSocialImage(url)
  })
})
</script>

<template>
  <footer
    v-editable="config"
    class="relative isolate"
    role="contentinfo"
    aria-label="Site footer"
  >
    <section class="content-grid">
      <StripeBand height="md" />

      <div
        class="grid w-full gap-10 pt-10 pb-8 lg:grid-cols-[minmax(220px,0.85fr)_minmax(0,2.15fr)] lg:gap-12 lg:pt-16 lg:pb-14"
      >
        <div class="flex flex-col items-start gap-6 border-border lg:border-r lg:pr-8">
          <NuxtLink
            :to="`/${locale}`"
            :aria-label="`${config?.siteName} - To Home`"
            class="shrink-0 text-primary"
          >
            <span class="inline-flex items-center gap-4">
              <OverdrawnBorder class="w-fit p-2">
                <Logo
                  class="size-5"
                  aria-hidden="true"
                  :aria-label="`${config?.siteName} - Logo`"
                />
              </OverdrawnBorder>
            </span>
          </NuxtLink>
          <Markdown
            v-if="config?.footerText"
            v-editable-field="{ id: config?.id, field: 'footerText' }"
            :content="config.footerText"
            class="prose max-w-[29ch] text-[15px] leading-[1.75] text-foreground"
          />
          <div class="mt-auto pt-4">
            <div
              v-if="config?.socialHeader"
              v-editable-field="{ id: config.id, field: 'socialHeader' }"
              class="mb-4 font-mono text-[11px] tracking-[0.06em] text-muted-foreground uppercase"
            >
              {{ config?.socialHeader }}
            </div>
            <div class="flex gap-x-3">
              <NuxtLink
                v-for="{ url, icon, name } in socialLinks"
                :key="url"
                :to="url"
                :title="name"
                target="_blank"
                class="transition-colors duration-300 ease-butter hover:text-accent-foreground"
              >
                <component
                  :is="icon"
                  :aria-label="name"
                  :alt="name"
                  class="size-[18px]"
                />
              </NuxtLink>
            </div>
          </div>
        </div>
        <nav
          class="nav-within grid grid-cols-2 gap-x-6 gap-y-9 text-sm sm:grid-cols-3 lg:grid-cols-4"
          aria-label="Footer"
        >
          <B10cksComponent
            v-for="block in config?.footerMenu"
            :key="block.id"
            :block="block"
          />
        </nav>
      </div>

      <div
        class="flex w-full flex-col gap-4 border-t border-border pt-6 pb-8 text-xs text-muted-foreground sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
      >
        <Markdown
          v-if="config?.copyright"
          v-editable-field="{ id: config?.id, field: 'copyright' }"
          class="prose"
          :content="config.copyright.replace('{year}', year)"
        />
        <div
          v-editable-field="{ id: config?.id, field: 'footerLinks' }"
          class="nav-within flex flex-wrap gap-x-5 gap-y-2"
        >
          <B10cksComponent
            v-for="block in config?.footerLinks"
            :key="block.id"
            :block="block"
          />
        </div>
      </div>
    </section>
  </footer>
</template>
