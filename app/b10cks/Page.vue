<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksConfig } from '~/b10cks/types'

import type { B10cksPage } from './types'

const { useB10cksConfig } = useB10cksApi()
const { config } = await useB10cksConfig<B10cksConfig>()

const props = defineProps<{ block: B10cksPage; content: IBContent }>()
defineOptions({
  inheritAttrs: false,
})

useB10cksSeo({
  block: computed(() => props.block),
  content: computed(() => props.content),
  metaPath: 'meta',
  defaultOgImage: config.value?.ogImage,
})
</script>

<template>
  <main
    v-editable="block"
    class="content-grid mb-24 space-y-24 xl:mb-48 xl:space-y-48 [&>:first-child:not(.content-full-width)]:mt-48"
  >
    <B10cksComponent
      v-for="(b, i) in block.body"
      :key="b.id"
      :block="b"
      :is-first="i === 0"
    />
  </main>
</template>
