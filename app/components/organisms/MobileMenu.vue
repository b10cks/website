<script setup lang="ts">
import type { B10cksButton } from '~/b10cks/types'

/**
 * The navigation below `lg`: a full-height sheet under the header, mounted on first open. While it
 * is open the page behind it is inert and does not scroll, and focus starts on its first link.
 */
const props = defineProps<{ open: boolean; items: TopMenuItem[]; actions?: B10cksButton[] }>()

const { t } = await useB10cksTranslations()
const toLink = useB10cksLink()
const sheet = ref<HTMLElement>()

async function apply(open: boolean) {
  document.documentElement.style.overflow = open ? 'hidden' : ''
  // Everything beside the header: page content, footer, skip link
  const header = sheet.value?.closest('header')
  for (const el of header?.parentElement?.children ?? []) {
    if (el !== header && el instanceof HTMLElement) el.inert = open
  }
  if (!open) return
  await nextTick()
  sheet.value?.querySelector<HTMLElement>('a, summary')?.focus()
}

watch(() => props.open, apply)
onMounted(() => apply(props.open))

onBeforeUnmount(() => {
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <Transition
    appear
    enter-active-class="transition duration-400 ease-out"
    enter-from-class="opacity-0"
    leave-active-class="transition duration-200 ease-out"
    leave-to-class="opacity-0"
  >
    <div
      v-show="open"
      id="site-sheet"
      ref="sheet"
      class="fixed inset-x-0 top-[var(--header-height)] bottom-0 overflow-y-auto overscroll-contain bg-canvas lg:hidden"
    >
      <nav
        :aria-label="t('a11y.main_navigation', 'Main')"
        class="frame flex flex-col px-[clamp(20px,4vw,56px)] pt-4 pb-10"
      >
        <template
          v-for="item in items"
          :key="item.id"
        >
          <details
            v-if="isMegaMenu(item)"
            class="group/sheet border-b border-line"
          >
            <summary
              class="flex cursor-pointer list-none items-center justify-between rounded-xs py-4 text-xl font-[520] text-ink [&::-webkit-details-marker]:hidden"
            >
              {{ item.name }}
              <Icon
                name="lucide:plus"
                class="size-4 text-ink-mute transition-transform duration-300 group-open/sheet:rotate-45"
              />
            </summary>
            <ul class="flex flex-col gap-1 pb-4">
              <template
                v-for="group in menuGroups(item)"
                :key="group.id"
              >
                <li
                  v-for="entry in group.items"
                  :key="entry.id"
                >
                  <NuxtLink
                    v-if="toLink(entry.link)"
                    :to="toLink(entry.link)!.to"
                    :target="toLink(entry.link)!.target"
                    class="flex items-center gap-3 rounded-md px-2 py-2.5 text-ink-soft hover:bg-raised hover:text-ink"
                  >
                    <Icon
                      v-if="entry.icon"
                      :name="iconName(entry.icon)"
                      class="size-4 text-ink-mute"
                    />
                    {{ entry.label }}
                  </NuxtLink>
                </li>
              </template>
            </ul>
          </details>
          <NuxtLink
            v-else-if="toLink(item.link)"
            :to="toLink(item.link)!.to"
            :target="toLink(item.link)!.target"
            class="rounded-xs border-b border-line py-4 text-xl font-[520] text-ink"
          >
            {{ item.label }}
          </NuxtLink>
        </template>
        <div class="mt-8 flex flex-wrap items-center gap-3">
          <B10cksComponent
            v-for="action in actions"
            :key="action.id"
            :block="action"
          />
          <LocaleSwitch
            :label="t('a11y.language', 'Language')"
            class="ml-auto"
          />
        </div>
      </nav>
    </div>
  </Transition>
</template>
