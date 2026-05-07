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
    class="relative"
    role="contentinfo"
    aria-label="Site footer"
  >
    <div class="bg-grid bg-sm absolute inset-x-0 bottom-0 h-96 mask-t-from-0%"></div>
    <section class="content-grid relative space-y-8 py-16">
      <div class="grid w-full gap-8 lg:grid-cols-12">
        <div class="flex flex-col gap-y-6 lg:col-span-3">
          <NuxtLink
            :to="`/${locale}`"
            :aria-label="`${config?.siteName} - To Home`"
            class="shrink-0 text-primary"
          >
            <Logo
              class="size-5"
              aria-hidden="true"
              :aria-label="`${config.siteName} - Logo`"
            />
          </NuxtLink>
          <Markdown
            v-if="config?.footerText"
            v-editable="config"
            v-editable-field="{ id: config?.id, field: 'footerText' }"
            :content="config.footerText"
            class="prose prose-invert"
          />
        </div>
        <B10cksComponent
          v-for="block in config?.footerMenu"
          :key="block.id"
          :block="block"
          class="col-span-2"
        />
        <div class="col-span-2">
          <div
            v-if="config?.socialHeader"
            v-editable-field="{ id: config.id, field: 'socialHeader' }"
            class="mb-4 font-mono text-xs tracking-wider text-muted-foreground uppercase"
          >
            {{ config?.socialHeader }}
          </div>
          <div class="flex gap-x-6 gap-y-4">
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
                class="h-6 w-6 text-foreground transition-colors duration-300 hover:text-primary"
              />
            </NuxtLink>
          </div>
        </div>
      </div>
      <div
        v-editable-field="{ id: config?.id, field: 'footerLinks' }"
        class="flex flex-col gap-4 divide-secondary text-sm sm:flex-row lg:mx-auto lg:divide-x"
      >
        <div
          class="lg:pr-4"
          v-for="block in config?.footerLinks"
          :key="block.id"
        >
          <B10cksComponent :block="block" />
        </div>
      </div>
      <div class="flex flex-col items-start md:flex-row lg:text-sm">
        <Markdown
          v-if="config?.copyright"
          v-editable-field="{ id: config?.id, field: 'copyright' }"
          class="order-2 w-full lg:-mt-6 lg:text-center"
          :content="config.copyright.replace('{year}', year)"
        />
      </div>
    </section>
  </footer>
</template>
