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
    <section class="content-grid relative pb-10">
      <PageFrame corners="bottom" />
      <StripeBand />

      <div class="rail-pad grid w-full gap-12 pt-10 pb-8 lg:grid-cols-12 lg:gap-8 lg:pt-14">
        <div
          class="flex flex-col items-start gap-6 border-border lg:col-span-4 lg:border-r lg:pr-12"
        >
          <NuxtLink
            :to="`/${locale}`"
            :aria-label="`${config?.siteName} - To Home`"
            class="shrink-0 text-primary"
          >
            <OverdrawnBorder class="w-fit p-2">
              <Logo
                class="size-5"
                aria-hidden="true"
                :aria-label="`${config?.siteName} - Logo`"
              />
            </OverdrawnBorder>
          </NuxtLink>
          <Markdown
            v-if="config?.footerText"
            v-editable-field="{ id: config?.id, field: 'footerText' }"
            :content="config.footerText"
            class="prose prose-invert max-w-xs text-sm text-muted-foreground"
          />
          <div class="mt-auto pt-6">
            <div
              v-if="config?.socialHeader"
              v-editable-field="{ id: config.id, field: 'socialHeader' }"
              class="mb-4 font-mono text-xs tracking-wider text-muted-foreground uppercase"
            >
              {{ config?.socialHeader }}
            </div>
            <div class="flex gap-x-5">
              <NuxtLink
                v-for="{ url, icon, name } in socialLinks"
                :key="url"
                :to="url"
                :title="name"
                target="_blank"
              >
                <component
                  :is="icon"
                  :aria-label="name"
                  :alt="name"
                  class="size-5 text-muted-foreground transition-colors duration-300 hover:text-primary"
                />
              </NuxtLink>
            </div>
          </div>
        </div>
        <nav
          class="nav-within grid grid-cols-2 gap-x-8 gap-y-10 text-sm sm:grid-cols-3 lg:col-span-8 lg:pl-4"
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
        class="rail-pad flex w-full flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
      >
        <Markdown
          v-if="config?.copyright"
          v-editable-field="{ id: config?.id, field: 'copyright' }"
          class="prose"
          :content="config.copyright.replace('{year}', year)"
        />
        <div
          v-editable-field="{ id: config?.id, field: 'footerLinks' }"
          class="nav-within flex flex-wrap gap-x-6 gap-y-2"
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
