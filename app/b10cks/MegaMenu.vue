<script setup lang="ts">
import type { B10cksMegaMenu } from '~/b10cks/types'
import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuTrigger,
} from '~/components/ui/navigation-menu'

const props = defineProps<{ block: B10cksMegaMenu }>()

const cols = computed(() => {
  if (props.block?.items?.length === 1) return 'md:grid-cols-1'
  if (props.block?.items?.length === 2) return 'md:grid-cols-2'
  return 'md:grid-cols-3'
})

const width = computed(() => {
  if (props.block?.items?.length === 1) return 'md:w-96'
  if (props.block?.items?.length === 2) return 'md:w-160'
  return 'md:w-224'
})
</script>

<template>
  <NavigationMenuItem v-editable="block">
    <NavigationMenuTrigger
      v-if="block.name"
      v-editable-field="{ id: block.id, field: 'name' }"
    >
      {{ block.name }}
    </NavigationMenuTrigger>
    <NavigationMenuContent>
      <div
        class="grid gap-2"
        :class="[cols, width]"
      >
        <B10cksComponent
          v-for="item in block.items"
          :key="item.id"
          :block="item"
        />
      </div>
    </NavigationMenuContent>
  </NavigationMenuItem>
</template>
