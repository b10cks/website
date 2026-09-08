<script setup lang="ts">
import type { B10cksProductTab } from './types'
const props = defineProps<{ block: B10cksProductTab; active: boolean }>()

const buildLink = useB10cksLink()

const link = computed(() => buildLink(props.block.link))
</script>

<template>
  <div
    v-editable="block"
    :style="block.accent ? { '--accent': `var(--${block.accent})` } : undefined"
  >
    <div class="border border-border bg-background">
      <NuxtImg
        :src="block.media.full_path"
        :alt="String(block.media.data?.alt ?? block.caption ?? block.label)"
        :width="block.media.metadata?.width"
        :height="block.media.metadata?.height"
        sizes="xs:100vw lg:1280px"
        :loading="active ? 'eager' : 'lazy'"
        :class="[
          'aspect-[16/9] w-full object-top',
          block.fit === 'contain' ? 'object-contain' : 'object-cover',
        ]"
      />
    </div>
    <div
      class="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 px-3.5 py-6 sm:px-[22px] sm:py-7"
    >
      <p
        v-if="block.caption"
        v-editable-field="{ id: block.id, field: 'caption' }"
        class="max-w-prose text-sm leading-[1.7] text-foreground sm:text-[15px]"
      >
        {{ block.caption }}
      </p>
      <NuxtLink
        v-if="link && block.linkLabel"
        v-bind="link"
        class="group ml-auto inline-flex shrink-0 items-center gap-5 font-mono text-xs tracking-wider text-muted-foreground uppercase transition-colors duration-200 hover:text-accent sm:text-[13px]"
      >
        {{ block.linkLabel }}
        <Icon
          name="lucide:arrow-up-right"
          aria-hidden="true"
          class="size-4 transition-transform duration-300 ease-butter group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </NuxtLink>
    </div>
  </div>
</template>
