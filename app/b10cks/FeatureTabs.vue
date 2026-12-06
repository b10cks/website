<script setup lang="ts">
import type { B10cksFeatureTabs } from '~/b10cks/types'

/**
 * Product tour. Tabs advance on their own while the section is on screen, with a progress line
 * under the active tab; any interaction, hover or focus stops the autoplay for good.
 */
const props = defineProps<{ block: B10cksFeatureTabs }>()

const DURATION = 7000
const tabs = computed(() => props.block.tabs ?? [])
const active = ref(0)
const current = computed(() => tabs.value[active.value])
const autoplay = ref(true)
const progress = ref(0)
const root = ref<HTMLElement>()
const tabId = useId()

const toLink = useB10cksLink()
const link = computed(() => toLink(current.value?.link))
const points = computed(() => current.value?.points?.split('\n').filter(Boolean) ?? [])

function select(index: number, user = true) {
  active.value = index
  progress.value = 0
  if (user) autoplay.value = false
}

function onKeydown(event: KeyboardEvent) {
  const last = tabs.value.length - 1
  const map: Record<string, number> = {
    ArrowRight: active.value === last ? 0 : active.value + 1,
    ArrowDown: active.value === last ? 0 : active.value + 1,
    ArrowLeft: active.value === 0 ? last : active.value - 1,
    ArrowUp: active.value === 0 ? last : active.value - 1,
    Home: 0,
    End: last,
  }
  const next = map[event.key]
  if (next === undefined) return
  event.preventDefault()
  select(next)
  document.getElementById(`${tabId}-tab-${next}`)?.focus()
}

onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    autoplay.value = false
    return
  }
  let visible = false
  let last = performance.now()
  let frame = 0
  const observer = new IntersectionObserver(
    ([entry]) => (visible = Boolean(entry?.isIntersecting)),
    {
      threshold: 0.35,
    }
  )
  if (root.value) observer.observe(root.value)

  const tick = (now: number) => {
    const delta = now - last
    last = now
    if (autoplay.value && visible && tabs.value.length > 1) {
      progress.value += delta / DURATION
      if (progress.value >= 1) select((active.value + 1) % tabs.value.length, false)
    }
    frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    observer.disconnect()
  })
})
</script>

<template>
  <PageSection
    v-editable="block"
    pad="none"
    :inset="false"
  >
    <div
      ref="root"
      @pointerenter="autoplay = false"
      @focusin="autoplay = false"
    >
      <div class="px-[clamp(20px,4vw,56px)] pt-20 pb-12 md:pt-32 md:pb-16">
        <SectionIntro
          :block-id="block.id"
          :eyebrow="block.eyebrow"
          :title="block.title"
          :lead="block.lead"
        />
      </div>

      <div
        role="tablist"
        :aria-label="block.title?.replace('\n', ' ')"
        class="grid [scrollbar-width:none] grid-flow-col overflow-x-auto border-t border-line"
        :style="{ gridTemplateColumns: `repeat(${tabs.length}, minmax(140px, 1fr))` }"
        @keydown="onKeydown"
      >
        <button
          v-for="(tab, i) in tabs"
          :id="`${tabId}-tab-${i}`"
          :key="tab.id"
          v-editable="tab"
          role="tab"
          type="button"
          :aria-selected="i === active"
          :aria-controls="`${tabId}-panel`"
          :tabindex="i === active ? 0 : -1"
          :class="[
            'group/tab relative flex cursor-pointer items-center gap-2.5 border-r border-line px-5 py-5 text-left text-[0.9375rem] transition-colors duration-300 last:border-r-0',
            i === active
              ? 'bg-raised/50 text-ink'
              : 'text-ink-mute hover:bg-raised/25 hover:text-ink-soft',
          ]"
          @click="select(i)"
        >
          <Icon
            v-if="tab.icon"
            :name="iconName(tab.icon)"
            :class="[
              'size-4 shrink-0 transition-colors duration-300',
              i === active ? 'text-brand-bright' : '',
            ]"
          />
          <span class="font-[520] whitespace-nowrap">{{ tab.label }}</span>
          <span
            class="absolute inset-x-0 top-0 h-px origin-left bg-brand"
            :style="{
              transform: `scaleX(${i === active ? (autoplay ? progress : 1) : 0})`,
              transition: autoplay ? 'none' : 'transform 0.4s var(--ease-out)',
            }"
          />
        </button>
      </div>

      <div
        :id="`${tabId}-panel`"
        role="tabpanel"
        :aria-labelledby="`${tabId}-tab-${active}`"
        class="grid border-t border-line lg:grid-cols-[0.85fr_1.15fr]"
      >
        <Transition
          mode="out-in"
          enter-active-class="transition duration-500 ease-out"
          enter-from-class="opacity-0 translate-y-2"
          leave-active-class="transition duration-200 ease-out"
          leave-to-class="opacity-0"
        >
          <div
            v-if="current"
            :key="current.id"
            class="flex flex-col gap-5 px-[clamp(20px,4vw,56px)] py-12 lg:border-r lg:border-line lg:py-16"
          >
            <h3
              v-editable-field="{ id: current.id, field: 'title' }"
              class="text-headline font-[540] text-ink"
            >
              {{ current.title }}
            </h3>
            <p
              v-if="current.body"
              v-editable-field="{ id: current.id, field: 'body' }"
              class="text-[1.0625rem] leading-relaxed text-ink-soft"
            >
              {{ current.body }}
            </p>
            <ul
              v-if="points.length"
              class="flex flex-col gap-2.5"
            >
              <li
                v-for="point in points"
                :key="point"
                class="flex gap-3 text-[0.9375rem] text-ink-soft"
              >
                <Icon
                  name="lucide:check"
                  class="mt-[3px] size-4 shrink-0 text-brand-bright"
                />{{ point }}
              </li>
            </ul>
            <UiArrowLink
              v-if="link"
              :to="link.to"
              :target="link.target"
              class="mt-2"
            >
              {{ current.linkLabel }}
            </UiArrowLink>
          </div>
        </Transition>

        <div class="relative overflow-hidden bg-sunken/50 p-[clamp(16px,3.5vw,48px)]">
          <div
            class="dot-field absolute inset-0"
            aria-hidden="true"
          />
          <Transition
            mode="out-in"
            enter-active-class="transition duration-700 ease-out"
            enter-from-class="opacity-0 scale-[0.985] blur-sm"
            leave-active-class="transition duration-200 ease-out"
            leave-to-class="opacity-0"
          >
            <VisualStage
              v-if="current"
              :key="current.id"
              :visual="current.visual"
              :image="current.image"
              class="relative"
            />
          </Transition>
        </div>
      </div>
    </div>
  </PageSection>
</template>
