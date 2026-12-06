<script setup lang="ts">
/**
 * An automation: a trigger fans out into actions, each with its last run status. Below 28rem the
 * actions hang under the trigger instead of beside it.
 */
const { t } = await useB10cksTranslations()

const actions = computed(() => [
  {
    icon: 'lucide:refresh-cw',
    label: t('visual.automations.purge', 'Purge CDN cache'),
    time: '120 ms',
  },
  {
    icon: 'lucide:webhook',
    label: t('visual.automations.webhook', 'Rebuild storefront'),
    time: '340 ms',
  },
  { icon: 'lucide:bell', label: t('visual.automations.notify', 'Notify #content'), time: '90 ms' },
])
</script>

<template>
  <div
    class="flex h-full flex-col justify-center gap-3 p-4 @md:flex-row @md:items-center @md:gap-[8%] @md:p-5"
  >
    <div
      class="panel flex shrink-0 flex-col gap-1.5 !rounded-md p-3 shadow-[0_0_0_1px_oklch(0.82_0.14_78/35%)] @md:w-[38%]"
    >
      <span class="text-[11px] text-hue-amber">{{
        t('visual.automations.trigger', 'Trigger')
      }}</span>
      <span class="flex min-w-0 items-center gap-1.5 font-[540] text-ink">
        <Icon
          name="lucide:zap"
          class="size-3.5 shrink-0 text-hue-amber"
        />
        <span class="truncate font-mono text-[0.92em]">content.published</span>
      </span>
      <span class="truncate text-ink-mute">{{
        t('visual.automations.scope', 'Folder: /stories')
      }}</span>
    </div>
    <div
      class="relative flex min-w-0 flex-col gap-2.5 @max-md:ml-3 @max-md:border-l @max-md:border-hue-amber/40 @max-md:pl-3 @md:flex-1"
    >
      <svg
        class="absolute top-0 -left-[22%] hidden h-full w-[22%] @md:block"
        viewBox="0 0 40 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          v-for="(y, i) in [17, 50, 83]"
          :key="i"
          :d="`M0 50 C 20 50, 20 ${y}, 40 ${y}`"
          class="branch"
          :style="{ animationDelay: `${i * 0.25}s` }"
        />
      </svg>
      <div
        v-for="(action, i) in actions"
        :key="action.label"
        class="panel flex items-center gap-2 !rounded-md px-2.5 py-2"
      >
        <Icon
          :name="action.icon"
          class="size-3.5 shrink-0 text-ink-soft"
        />
        <span class="truncate text-ink">{{ action.label }}</span>
        <span
          class="status ml-auto flex shrink-0 items-center gap-1 text-[11px] text-ink-mute"
          :style="{ animationDelay: `${0.6 + i * 0.25}s` }"
        >
          <Icon
            name="lucide:circle-check"
            class="size-3.5 text-hue-green"
          />{{ action.time }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.branch {
  fill: none;
  stroke: oklch(0.82 0.14 78 / 55%);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
  stroke-dasharray: 60;
  stroke-dashoffset: 60;
  animation: draw 4s var(--ease-out) infinite;
}

.status {
  animation: done 4s var(--ease-out) infinite;
}

@keyframes draw {
  30%,
  100% {
    stroke-dashoffset: 0;
  }
}

@keyframes done {
  0%,
  20% {
    opacity: 0;
  }
  35%,
  100% {
    opacity: 1;
  }
}
</style>
