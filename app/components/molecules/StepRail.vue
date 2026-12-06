<script setup lang="ts">
import type { B10cksHeroStep } from '~/b10cks/types'

/**
 * Words on a rail that jump to sections further down the page and mark the one being read: the
 * last target whose top has passed 40% of the viewport height. Observers only wake the check up
 * when a target moves across that line, so scrolling costs nothing in between.
 */
const props = defineProps<{ steps: B10cksHeroStep[] }>()

const { t } = await useB10cksTranslations()
const current = ref<string>()
let observer: IntersectionObserver | undefined

function update() {
  const line = window.innerHeight * 0.4
  current.value = props.steps.findLast(
    (step) => (document.getElementById(step.target)?.getBoundingClientRect().top ?? line) < line
  )?.target
}

onMounted(() => {
  observer = new IntersectionObserver(update, { rootMargin: '0px 0px -60% 0px' })
  for (const step of props.steps) {
    const target = document.getElementById(step.target)
    if (target) observer.observe(target)
  }
})
onBeforeUnmount(() => observer?.disconnect())

function go(event: MouseEvent, id: string) {
  const target = document.getElementById(id)
  if (!target) return
  event.preventDefault()
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
  history.replaceState(history.state, '', `#${id}`)
  current.value = id
}
</script>

<template>
  <nav :aria-label="t('labels.steps.nav', 'On this page')">
    <ol class="grid max-w-[34rem] grid-cols-2 gap-x-4 gap-y-5 sm:flex sm:gap-2">
      <li
        v-for="step in steps"
        :key="step.id"
        v-editable="step"
        class="min-w-0 flex-1"
      >
        <a
          :href="`#${step.target}`"
          :aria-current="current === step.target ? 'location' : undefined"
          class="group/step flex flex-col gap-2.5 pt-1 text-sm font-[520] text-ink-mute transition-colors duration-300 hover:text-ink aria-[current]:text-ink"
          @click="go($event, step.target)"
        >
          <span class="relative block h-px overflow-hidden bg-line-strong">
            <span
              class="absolute inset-0 origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out group-hover/step:scale-x-[0.35] group-aria-[current]/step:scale-x-100"
            />
          </span>
          <span class="truncate">{{ step.label }}</span>
        </a>
      </li>
    </ol>
  </nav>
</template>
