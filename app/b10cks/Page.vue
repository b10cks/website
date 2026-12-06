<script setup lang="ts">
import type { IBContent } from '@b10cks/client'

import type { B10cksConfig, B10cksPage } from '~/b10cks/types'

const props = defineProps<{ block: B10cksPage; content: IBContent }>()
defineOptions({ inheritAttrs: false })

const config = inject<Ref<B10cksConfig>>('config')

useB10cksSeo({
  block: computed(() => props.block),
  content: computed(() => props.content),
  metaPath: 'meta',
  defaultOgImage: config?.value?.ogImage,
})
</script>

<template>
  <main
    id="main"
    v-editable="block"
    class="rails relative isolate flex-1"
  >
    <B10cksComponent
      v-for="(section, index) in block.body"
      :key="section.id"
      :block="section"
      :is-first="index === 0"
    />
  </main>
</template>
