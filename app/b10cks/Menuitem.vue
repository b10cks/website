<script setup lang="ts">
import type { B10cksMenuitem } from '~/b10cks/types'
import { NavigationMenuLink } from '~/components/ui/navigation-menu'
const buildLink = useB10cksLink()

defineProps<{ block: B10cksMenuitem; activeClass?: string }>()
</script>

<template>
  <NavigationMenuLink as-child>
    <NuxtLink
      v-editable="block"
      v-bind="buildLink(block.link)"
      class="flex items-center gap-6"
    >
      <OverdrawnBorder
        v-if="block.icon"
        class="bg-background p-2"
      >
        <Icon
          v-editable-field="{ id: block.id, field: 'icon' }"
          :name="`lucide:${block.icon}`"
        />
      </OverdrawnBorder>
      <div class="gap-2">
        <div class="flex items-center gap-2">
          <span
            v-editable-field="{ id: block.id, field: 'label' }"
            class="flex font-medium text-primary"
            >{{ block.label }}</span
          >
          <span
            v-editable-field="{ id: block.id, field: 'badge' }"
            v-if="block.badge"
            class="flex rounded-md bg-accent px-1 text-[10px]"
            >{{ block.badge }}</span
          >
        </div>
        <p
          class="text-xs tracking-wide text-muted-foreground"
          v-if="block.description"
        >
          {{ block.description }}
        </p>
      </div>
    </NuxtLink>
  </NavigationMenuLink>
</template>
