<script setup lang="ts">
import type { B10cksPricingPlans } from '~/b10cks/types'

defineProps<{ block: B10cksPricingPlans }>()

const { plans } = await usePricingPlans()
</script>

<template>
  <LazySectionPricingPlans
    :block="block"
    :plans="plans"
    hydrate-never
  />
</template>
