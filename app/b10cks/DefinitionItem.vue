<script setup lang="ts">

import type { B10cksDefinitionItem } from '~/b10cks/types'

defineProps<{ block: B10cksDefinitionItem }>()

</script>

<template>
  <dl
    v-editable="block"
    class="grid grid-cols-2 gap-4 md:gap-8"
  >
    <dt
      v-editable-field="{ id: block.id, field: 'term' }"
      class="text-right text-sm font-semibold leading-6 text-gray-600 md:leading-8"
    >
      {{ block.term }}
    </dt>
    <dd>
      <Markdown
        v-if="block.definition"
        v-editable-field="{ id: block.id, field: 'definition' }"
        :content="block.definition"
        class="prose text-sm leading-6 md:leading-8"
      />
    </dd>
  </dl>
</template>

<style scoped>

</style>
