<script setup lang="ts">
import type { B10cksFeatureMatrix } from '~/b10cks/types'
import type { Plan } from '~/composables/usePricingPlans'

const props = defineProps<{ block: B10cksFeatureMatrix }>()

const { plans } =
  props.block.source === 'custom' ? { plans: ref<Plan[]>([]) } : await usePricingPlans()
</script>

<template>
  <LazySectionFeatureMatrix
    :block="block"
    :plans="plans"
    hydrate-on-visible
  />
</template>
