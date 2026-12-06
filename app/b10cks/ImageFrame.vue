<script setup lang="ts">
import type { B10cksImageFrame } from '~/b10cks/types'

defineProps<{ block: B10cksImageFrame }>()
</script>

<template>
  <PageSection
    v-editable="block"
    pad="md"
  >
    <figure
      v-reveal
      class="reveal-item flex flex-col gap-4"
    >
      <BrowserFrame
        v-if="block.chrome !== 'plain'"
        :address="block.address"
      >
        <NuxtImg
          v-if="block.image?.full_path"
          provider="ilum"
          :src="block.image.full_path"
          :alt="block.image.data?.alt ?? block.caption ?? ''"
          :width="block.image.metadata?.width"
          :height="block.image.metadata?.height"
          sizes="xs:100vw lg:1200px"
          loading="lazy"
          class="block h-auto w-full"
        />
      </BrowserFrame>
      <div
        v-else
        class="panel overflow-hidden"
      >
        <NuxtImg
          v-if="block.image?.full_path"
          provider="ilum"
          :src="block.image.full_path"
          :alt="block.image.data?.alt ?? block.caption ?? ''"
          :width="block.image.metadata?.width"
          :height="block.image.metadata?.height"
          sizes="xs:100vw lg:1200px"
          loading="lazy"
          class="block h-auto w-full"
        />
      </div>
      <figcaption
        v-if="block.caption"
        class="text-center text-sm text-ink-mute"
      >
        {{ block.caption }}
      </figcaption>
    </figure>
  </PageSection>
</template>
