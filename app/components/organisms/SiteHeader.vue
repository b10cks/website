<script setup lang="ts">
import type { B10cksConfig } from '~/b10cks/types'

/**
 * Sticky header. The blur sits on its own layer: a backdrop-filter on the header itself would
 * become the containing block of the fixed mobile sheet and clip it.
 * Mega menus open on hover with a short intent delay, or on click and keyboard, which keeps them
 * open until Escape, an outside click, or focus leaving the menu. Below `lg` the MobileMenu sheet
 * takes over.
 */
const config = inject<Ref<B10cksConfig>>('config')
const route = useRoute()
const { t } = await useB10cksTranslations()
const toLink = useB10cksLink()
const toContent = useContentPath()

const items = computed<TopMenuItem[]>(() => config?.value?.mainMenu ?? [])

const header = ref<HTMLElement>()
const sheetToggle = ref<HTMLButtonElement>()
const open = ref<string | null>(null)
/** Opened by click or keyboard: pointer leaving the header does not close it. */
const pinned = ref(false)
const sheet = ref(false)
/** The sheet renders on first use, so its links stay out of the server HTML. */
const sheetUsed = ref(false)
watch(sheet, (open) => open && (sheetUsed.value = true))
const scrolled = ref(false)
let hoverTimer: ReturnType<typeof setTimeout> | undefined

function hover(id: string | null) {
  if (pinned.value && !id) return
  clearTimeout(hoverTimer)
  hoverTimer = setTimeout(() => (open.value = id), id ? 90 : 160)
}

function toggle(id: string) {
  clearTimeout(hoverTimer)
  const closing = open.value === id && pinned.value
  open.value = closing ? null : id
  pinned.value = !closing
}

function closeMenu() {
  open.value = null
  pinned.value = false
}

function onFocusOut(event: FocusEvent) {
  const next = event.relatedTarget
  if (!(next instanceof Node) || !(event.currentTarget as HTMLElement).contains(next)) closeMenu()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  if (open.value) {
    header.value?.querySelector<HTMLElement>(`[aria-controls="mega-${open.value}"]`)?.focus()
    closeMenu()
  } else if (sheet.value) {
    sheet.value = false
    sheetToggle.value?.focus()
  }
}

function onPointerDown(event: PointerEvent) {
  if (open.value && !header.value?.contains(event.target as Node)) closeMenu()
}

watch(
  () => route.fullPath,
  () => {
    closeMenu()
    sheet.value = false
  }
)

onMounted(() => {
  const onScroll = () => (scrolled.value = scrollY > 8)
  onScroll()
  addEventListener('scroll', onScroll, { passive: true })
  addEventListener('keydown', onKeydown)
  addEventListener('pointerdown', onPointerDown)
  onBeforeUnmount(() => {
    removeEventListener('scroll', onScroll)
    removeEventListener('keydown', onKeydown)
    removeEventListener('pointerdown', onPointerDown)
    clearTimeout(hoverTimer)
  })
})
</script>

<template>
  <header
    ref="header"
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
    <div class="frame flex h-full items-center gap-6 px-[clamp(20px,4vw,56px)] lg:gap-8">
      <NuxtLink
        :to="toContent('home')"
        :aria-label="t('a11y.home', 'b10cks home')"
        class="-m-2 grid size-10 shrink-0 place-items-center rounded-sm"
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
            @mouseenter="hover(isMegaMenu(item) ? item.id : null)"
            @focusout="isMegaMenu(item) && open === item.id && onFocusOut($event)"
          >
            <template v-if="isMegaMenu(item)">
              <button
                type="button"
                :aria-expanded="open === item.id"
                :aria-controls="`mega-${item.id}`"
                :class="[
                  'flex h-full cursor-pointer items-center gap-1 px-3 text-[0.9375rem] transition-colors duration-200 focus-visible:-outline-offset-8',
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
                      gridTemplateColumns: `repeat(${Math.max(menuGroups(item).length, 1)}, minmax(0, 1fr))`,
                    }"
                  >
                    <div
                      v-for="group in menuGroups(item)"
                      :key="group.id"
                      class="flex flex-col gap-2"
                    >
                      <p
                        v-if="group.header"
                        :id="`menu-${group.id}`"
                        class="mb-2 px-3 text-sm text-ink-mute"
                      >
                        {{ group.header }}
                      </p>
                      <ul
                        class="flex flex-col gap-2"
                        :aria-labelledby="group.header ? `menu-${group.id}` : undefined"
                      >
                        <li
                          v-for="entry in group.items"
                          :key="entry.id"
                        >
                          <MenuLink :entry="entry" />
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Transition>
            </template>
            <NuxtLink
              v-else-if="toLink(item.link)"
              :to="toLink(item.link)!.to"
              :target="toLink(item.link)!.target"
              class="flex h-full items-center px-3 text-[0.9375rem] text-ink-soft transition-colors duration-200 hover:text-ink focus-visible:-outline-offset-8"
              active-class="text-ink"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="ml-auto flex items-center gap-3">
        <div class="hidden md:block">
          <GithubStars />
        </div>
        <LocaleSwitch
          :label="t('a11y.language', 'Language')"
          class="hidden sm:flex"
        />
        <div class="hidden items-center gap-2 sm:flex">
          <B10cksComponent
            v-for="action in config?.actions"
            :key="action.id"
            :block="{ ...action, size: 'sm' }"
          />
        </div>
        <button
          ref="sheetToggle"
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

    <LazyMobileMenu
      v-if="sheetUsed"
      :open="sheet"
      :items="items"
      :actions="config?.actions"
    />
  </header>
</template>
