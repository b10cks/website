<script setup lang="ts">
import type { B10cksConfig, B10cksMegaMenu, B10cksMenu, B10cksMenuitem } from '~/b10cks/types'

/**
 * Sticky header. The blur sits on its own layer: a backdrop-filter on the header itself would
 * become the containing block of the fixed mobile sheet and clip it.
 * Mega menus open on hover with a short intent delay, and on click or keyboard;
 * Escape and outside clicks close them. Below `lg` a full-screen sheet takes over.
 */
const config = inject<Ref<B10cksConfig>>('config')
const toContent = useContentPath()
const route = useRoute()
const { t } = await useB10cksTranslations()
const toLink = useB10cksLink()

type TopItem = B10cksMenuitem | B10cksMegaMenu
const items = computed<TopItem[]>(() => config?.value?.mainMenu ?? [])

const isMega = (item: TopItem): item is B10cksMegaMenu => item.block === 'megaMenu'
const groupsOf = (item: B10cksMegaMenu) => {
  const groups: B10cksMenu[] = []
  const loose: B10cksMenuitem[] = []
  for (const child of item.items ?? []) {
    if (child.block === 'menu') groups.push(child)
    else loose.push(child)
  }
  return loose.length
    ? [...groups, { id: `${item.id}-loose`, block: 'menu', items: loose } as B10cksMenu]
    : groups
}

const open = ref<string | null>(null)
const sheet = ref(false)
const scrolled = ref(false)
let hoverTimer: ReturnType<typeof setTimeout> | undefined

function hover(id: string | null) {
  clearTimeout(hoverTimer)
  hoverTimer = setTimeout(() => (open.value = id), id ? 90 : 160)
}

function toggle(id: string) {
  clearTimeout(hoverTimer)
  open.value = open.value === id ? null : id
}

function close() {
  open.value = null
  sheet.value = false
}

watch(() => route.fullPath, close)
watch(sheet, (value) => {
  if (import.meta.client) document.documentElement.style.overflow = value ? 'hidden' : ''
})

onMounted(() => {
  const onScroll = () => (scrolled.value = scrollY > 8)
  const onKey = (event: KeyboardEvent) => event.key === 'Escape' && close()
  onScroll()
  addEventListener('scroll', onScroll, { passive: true })
  addEventListener('keydown', onKey)
  onBeforeUnmount(() => {
    removeEventListener('scroll', onScroll)
    removeEventListener('keydown', onKey)
    document.documentElement.style.overflow = ''
  })
})
</script>

<template>
  <header
    :class="[
      'rails sticky top-0 z-50 h-[var(--header-height)] border-b transition-[border-color] duration-500',
      scrolled || open || sheet ? 'border-line' : 'border-transparent',
    ]"
    @mouseleave="hover(null)"
  >
    <div
      aria-hidden="true"
      :class="[
        'absolute inset-0 -z-10 bg-canvas/80 backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-500',
        scrolled || open || sheet ? 'opacity-100' : 'opacity-0',
      ]"
    />
    <div class="frame flex h-full items-center gap-8 px-[clamp(20px,4vw,56px)]">
      <NuxtLink
        :to="toContent('home')"
        :aria-label="t('a11y.home', 'b10cks home')"
        class="shrink-0"
      >
        <BrandMark />
      </NuxtLink>

      <nav
        :aria-label="t('a11y.main_navigation', 'Main')"
        class="hidden h-full lg:block"
      >
        <ul class="flex h-full items-center gap-1">
          <li
            v-for="item in items"
            :key="item.id"
            class="h-full"
            @mouseenter="isMega(item) ? hover(item.id) : hover(null)"
          >
            <template v-if="isMega(item)">
              <button
                type="button"
                :aria-expanded="open === item.id"
                :aria-controls="`mega-${item.id}`"
                :class="[
                  'flex h-full cursor-pointer items-center gap-1 px-3 text-[0.9375rem] transition-colors duration-200',
                  open === item.id ? 'text-ink' : 'text-ink-soft hover:text-ink',
                ]"
                @click="toggle(item.id)"
              >
                {{ item.name }}
                <Icon
                  name="lucide:chevron-down"
                  :class="[
                    'size-3.5 transition-transform duration-300 ease-out',
                    open === item.id && 'rotate-180',
                  ]"
                />
              </button>
              <Transition
                enter-active-class="transition duration-300 ease-out"
                enter-from-class="opacity-0 -translate-y-1"
                leave-active-class="transition duration-150 ease-out"
                leave-to-class="opacity-0"
              >
                <div
                  v-show="open === item.id"
                  :id="`mega-${item.id}`"
                  class="absolute inset-x-0 top-full border-b border-line bg-canvas/95 shadow-[0_40px_80px_-40px_oklch(0_0_0/80%)] backdrop-blur-xl"
                >
                  <div
                    class="frame grid gap-x-10 gap-y-8 px-[clamp(20px,4vw,56px)] py-10"
                    :style="{
                      gridTemplateColumns: `repeat(${Math.max(groupsOf(item).length, 1)}, minmax(0, 1fr))`,
                    }"
                  >
                    <div
                      v-for="group in groupsOf(item)"
                      :key="group.id"
                      class="flex flex-col gap-2"
                    >
                      <p
                        v-if="group.header"
                        class="mb-2 px-3 text-sm text-ink-mute"
                      >
                        {{ group.header }}
                      </p>
                      <NuxtLink
                        v-for="entry in group.items"
                        :key="entry.id"
                        :to="toLink(entry.link)?.to ?? '#'"
                        :target="toLink(entry.link)?.target"
                        class="group/entry flex gap-3.5 rounded-md p-3 transition-colors duration-200 hover:bg-raised"
                      >
                        <span
                          v-if="entry.icon"
                          class="grid size-9 shrink-0 place-items-center rounded-sm border border-line-strong bg-raised-2 text-ink-soft transition-colors duration-300 group-hover/entry:border-brand/50 group-hover/entry:text-brand-bright"
                        >
                          <Icon
                            :name="iconName(entry.icon)"
                            class="size-4"
                          />
                        </span>
                        <span class="flex flex-col gap-0.5">
                          <span
                            class="flex items-center gap-2 text-[0.9375rem] font-[520] text-ink"
                          >
                            {{ entry.label }}
                            <UiBadge
                              v-if="entry.badge"
                              tone="brand"
                              >{{ entry.badge }}</UiBadge
                            >
                          </span>
                          <span
                            v-if="entry.description"
                            class="text-sm leading-snug text-ink-mute"
                            >{{ entry.description }}</span
                          >
                        </span>
                      </NuxtLink>
                    </div>
                  </div>
                </div>
              </Transition>
            </template>
            <NuxtLink
              v-else
              :to="toLink(item.link)?.to ?? '#'"
              :target="toLink(item.link)?.target"
              class="flex h-full items-center px-3 text-[0.9375rem] text-ink-soft transition-colors duration-200 hover:text-ink"
              active-class="text-ink"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="ml-auto flex items-center gap-3">
        <GithubStars class="hidden md:inline-flex" />
        <LocaleSwitch class="hidden sm:flex" />
        <div class="hidden items-center gap-2 sm:flex">
          <B10cksComponent
            v-for="action in config?.actions"
            :key="action.id"
            :block="{ ...action, size: 'sm' }"
          />
        </div>
        <button
          type="button"
          class="relative grid size-10 cursor-pointer place-items-center text-ink lg:hidden"
          :aria-expanded="sheet"
          aria-controls="site-sheet"
          :aria-label="
            sheet ? t('a11y.close_menu', 'Close menu') : t('a11y.open_menu', 'Open menu')
          "
          @click="sheet = !sheet"
        >
          <span
            :class="[
              'absolute h-px w-5 bg-current transition-transform duration-300 ease-out',
              sheet ? 'rotate-45' : '-translate-y-1',
            ]"
          />
          <span
            :class="[
              'absolute h-px w-5 bg-current transition-transform duration-300 ease-out',
              sheet ? '-rotate-45' : 'translate-y-1',
            ]"
          />
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-400 ease-out"
      enter-from-class="opacity-0"
      leave-active-class="transition duration-200 ease-out"
      leave-to-class="opacity-0"
    >
      <div
        v-show="sheet"
        id="site-sheet"
        class="fixed inset-x-0 top-[var(--header-height)] bottom-0 overflow-y-auto bg-canvas lg:hidden"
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
              v-if="isMega(item)"
              class="group/sheet border-b border-line"
            >
              <summary
                class="flex cursor-pointer list-none items-center justify-between py-4 text-xl font-[520] text-ink [&::-webkit-details-marker]:hidden"
              >
                {{ item.name }}
                <Icon
                  name="lucide:plus"
                  class="size-4 text-ink-mute transition-transform duration-300 group-open/sheet:rotate-45"
                />
              </summary>
              <div class="flex flex-col gap-1 pb-4">
                <template
                  v-for="group in groupsOf(item)"
                  :key="group.id"
                >
                  <NuxtLink
                    v-for="entry in group.items"
                    :key="entry.id"
                    :to="toLink(entry.link)?.to ?? '#'"
                    :target="toLink(entry.link)?.target"
                    class="flex items-center gap-3 rounded-md px-2 py-2.5 text-ink-soft hover:bg-raised hover:text-ink"
                  >
                    <Icon
                      v-if="entry.icon"
                      :name="iconName(entry.icon)"
                      class="size-4 text-ink-mute"
                    />
                    {{ entry.label }}
                  </NuxtLink>
                </template>
              </div>
            </details>
            <NuxtLink
              v-else
              :to="toLink(item.link)?.to ?? '#'"
              :target="toLink(item.link)?.target"
              class="border-b border-line py-4 text-xl font-[520] text-ink"
            >
              {{ item.label }}
            </NuxtLink>
          </template>
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <B10cksComponent
              v-for="action in config?.actions"
              :key="action.id"
              :block="action"
            />
            <LocaleSwitch class="ml-auto" />
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>
