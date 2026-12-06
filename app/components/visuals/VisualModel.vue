<script setup lang="ts">
/** A content model: a page whose body slot accepts typed blocks, drawn as connected schemas. */
const { t } = await useB10cksTranslations()

const fields = computed(() => [
  { name: 'title', type: t('visual.model.type_text', 'Text') },
  { name: 'lead', type: t('visual.model.type_textarea', 'Textarea') },
  { name: 'actions', type: t('visual.model.type_blocks', 'Blocks') },
  { name: 'visual', type: t('visual.model.type_option', 'Option') },
])
</script>

<template>
  <div class="relative h-full p-4 @md:p-5">
    <svg
      class="absolute inset-4 hidden size-[calc(100%-2rem)] @md:inset-5 @md:block @md:size-[calc(100%-2.5rem)]"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        class="wire"
        d="M34 50 C 40 50, 40 25, 46 25"
      />
      <path
        class="wire"
        d="M34 50 C 40 50, 40 75, 46 75"
        style="animation-delay: -1.2s"
      />
    </svg>
    <div
      class="relative grid h-full grid-rows-[auto_1fr] gap-3 @md:grid-cols-[34%_1fr] @md:grid-rows-1 @md:items-center @md:gap-[12%]"
    >
      <div class="panel !rounded-md p-3">
        <div class="mb-2 flex items-center gap-1.5 text-ink">
          <Icon
            name="lucide:file"
            class="size-3.5 text-ink-mute"
          />
          <span class="font-[540]">{{ t('visual.model.page', 'Page') }}</span>
          <span
            class="ml-auto rounded-[3px] border border-line-strong px-1 text-[11px] text-ink-mute"
            >root</span
          >
        </div>
        <div class="flex flex-col gap-1 text-ink-soft @max-md:flex-row">
          <span
            class="flex flex-1 justify-between gap-2 rounded-xs bg-raised-2 px-1.5 py-1 text-ink"
            >body
            <span class="text-brand-bright">{{
              t('visual.model.type_blocks', 'Blocks')
            }}</span></span
          >
          <span class="flex flex-1 justify-between gap-2 px-1.5 py-1">meta <span>SEO</span></span>
        </div>
      </div>
      <div class="grid content-start gap-3 @md:h-full @md:grid-rows-2 @md:content-stretch">
        <div class="flex items-center">
          <div class="panel w-full !rounded-md p-3 shadow-[0_0_0_1px_oklch(0.7_0.155_247/35%)]">
            <div class="mb-2 flex items-center gap-1.5 text-ink">
              <span class="size-2 rounded-[2px] bg-brand" />
              <span class="font-[540]">{{ t('visual.editor.block_hero', 'Hero') }}</span>
              <span class="ml-auto text-[11px] text-ink-mute">{{
                t('visual.model.section', 'Section')
              }}</span>
            </div>
            <div class="grid grid-cols-2 gap-1">
              <span
                v-for="field in fields"
                :key="field.name"
                class="flex min-w-0 justify-between gap-2 rounded-xs bg-raised-2 px-1.5 py-1 text-ink"
              >
                {{ field.name
                }}<span class="truncate text-[11px] leading-[inherit] text-ink-mute">{{
                  field.type
                }}</span>
              </span>
            </div>
          </div>
        </div>
        <div class="flex items-center">
          <div class="panel w-full !rounded-md p-3">
            <div class="mb-2 flex items-center gap-1.5 text-ink">
              <span class="size-2 rounded-[2px] bg-hue-green" />
              <span class="font-[540]">{{ t('visual.model.block_features', 'Feature grid') }}</span>
              <span class="ml-auto text-[11px] text-ink-mute">{{
                t('visual.model.section', 'Section')
              }}</span>
            </div>
            <div class="flex gap-1">
              <span
                v-for="n in 3"
                :key="n"
                class="h-5 flex-1 rounded-xs border border-dashed border-line-strong"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wire {
  fill: none;
  stroke: var(--color-brand);
  stroke-width: 1;
  stroke-dasharray: 4 5;
  vector-effect: non-scaling-stroke;
  opacity: 0.7;
  animation: flow 2.4s linear infinite;
}

@keyframes flow {
  to {
    stroke-dashoffset: -36;
  }
}
</style>
