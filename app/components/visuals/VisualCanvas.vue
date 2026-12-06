<script setup lang="ts">
/** The planning canvas: pages as cards on an infinite dotted plane, linked by their structure. */
const { t } = await useB10cksTranslations()

const nodes = computed(() => [
  { x: 37, y: 42, label: t('visual.canvas.home', 'Home'), tone: 'bg-brand', main: true },
  { x: 8, y: 14, label: t('visual.canvas.product', 'Product'), tone: 'bg-hue-green' },
  { x: 66, y: 14, label: t('visual.canvas.stories', 'Stories'), tone: 'bg-hue-amber' },
  { x: 12, y: 72, label: t('visual.canvas.pricing', 'Pricing'), tone: 'bg-hue-violet' },
  { x: 66, y: 72, label: t('visual.canvas.contact', 'Contact'), tone: 'bg-hue-rose' },
])
</script>

<template>
  <div class="dot-field-full relative h-full overflow-hidden">
    <svg
      class="absolute inset-0 size-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        v-for="(d, i) in ['M50 50 L20 22', 'M50 50 L80 22', 'M50 50 L22 80', 'M50 50 L78 80']"
        :key="i"
        :d="d"
        class="link"
        :style="{ animationDelay: `${i * -0.5}s` }"
      />
    </svg>
    <div
      v-for="node in nodes"
      :key="node.label"
      :class="[
        'panel absolute flex w-[26%] flex-col gap-1.5 !rounded-md p-2.5 @md:w-[24%]',
        node.main &&
          'shadow-[0_0_0_1px_oklch(0.7_0.155_247/45%),0_20px_40px_-20px_oklch(0.7_0.155_247/40%)]',
      ]"
      :style="{ left: `${node.x}%`, top: `${node.y}%` }"
    >
      <span class="flex min-w-0 items-center gap-1.5 font-[540] text-ink">
        <span :class="['size-2 shrink-0 rounded-full', node.tone]" /><span class="truncate">{{
          node.label
        }}</span>
      </span>
      <span class="h-1 w-full rounded-full bg-raised-3" />
      <span class="h-1 w-2/3 rounded-full bg-raised-3" />
    </div>
    <div
      class="absolute right-3 bottom-3 flex items-center gap-1 rounded-xs border border-line-strong bg-raised px-1.5 py-1 text-[11px] text-ink-soft"
    >
      <Icon
        name="lucide:mouse-pointer-2"
        class="size-3"
      />
      {{ t('visual.canvas.zoom', '84%') }}
    </div>
  </div>
</template>

<style scoped>
.dot-field-full {
  background-image: radial-gradient(oklch(1 0 0 / 10%) 1px, transparent 1px);
  background-size: 16px 16px;
}

.link {
  fill: none;
  stroke: oklch(1 0 0 / 22%);
  stroke-width: 1;
  stroke-dasharray: 3 4;
  vector-effect: non-scaling-stroke;
  animation: flow 3s linear infinite;
}

@keyframes flow {
  to {
    stroke-dashoffset: -28;
  }
}
</style>
