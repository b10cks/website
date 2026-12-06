<script setup lang="ts">
/** An automation: a trigger fans out into actions, each with its last run status. */
const { t } = await useB10cksTranslations()

const actions = computed(() => [
  { icon: 'lucide:refresh-cw', label: t('visual.automations.purge', 'Purge CDN cache'), time: '120 ms' },
  { icon: 'lucide:webhook', label: t('visual.automations.webhook', 'Rebuild storefront'), time: '340 ms' },
  { icon: 'lucide:bell', label: t('visual.automations.notify', 'Notify #content'), time: '90 ms' },
])
</script>

<template>
  <div class="flex h-full items-center gap-[8%] p-5 text-[11px]">
    <div class="panel flex w-[36%] shrink-0 flex-col gap-1.5 !rounded-md p-3 shadow-[0_0_0_1px_oklch(0.82_0.14_78/35%)]">
      <span class="text-[9px] text-hue-amber">{{ t('visual.automations.trigger', 'Trigger') }}</span>
      <span class="flex items-center gap-1.5 font-[540] text-ink">
        <Icon
          name="lucide:zap"
          class="size-3 text-hue-amber"
        />
        <span class="font-mono text-[10px]">content.published</span>
      </span>
      <span class="text-ink-faint">{{ t('visual.automations.scope', 'Folder: /stories') }}</span>
    </div>
    <div class="relative flex flex-1 flex-col gap-2.5">
      <svg
        class="absolute top-0 -left-[22%] h-full w-[22%]"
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
          class="size-3 text-ink-mute"
        />
        <span class="truncate text-ink-soft">{{ action.label }}</span>
        <span
          class="status ml-auto flex shrink-0 items-center gap-1 text-[9px] text-ink-faint"
          :style="{ animationDelay: `${0.6 + i * 0.25}s` }"
        >
          <Icon
            name="lucide:circle-check"
            class="size-3 text-hue-green"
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
