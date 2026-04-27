<script setup lang="ts">
import type { B10cksPricingTable } from '~/b10cks/types'

defineProps<{ block: B10cksPricingTable }>()

interface Plan {
  id: string
  name: string
  description: string
  price: number
  period: string
  is_free: boolean
  contact_url?: string
  features: string[]
}

const { data: plans } = await useAsyncData<{ data: Plan[] }>(
  'pricing-plans',
  () => $fetch('https://api.b10cks.com/mgmt/v1/plans'),
  { default: () => ({ data: [] }) }
)
</script>

<template>
  <section>
    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <div
        v-for="plan in plans.data"
        :key="plan.id"
        class="bg-stripes relative flex flex-col p-5"
      >
        <div class="relative pb-2">
          <h3 class="text-2xl font-bold text-primary">{{ plan.name }}</h3>
          <p class="text-sm">{{ plan.description }}</p>
        </div>
        <div class="grow">
          <div class="flex items-baseline gap-2">
            <div class="text-3xl font-bold text-primary">
              {{ plan.contact_url ? 'On request' : plan.is_free ? 'Free' : `€${plan.price}` }}
            </div>
            <div
              v-if="!plan.contact_url && !plan.is_free"
              class="text-text-muted text-sm"
            >
              per month
            </div>
          </div>
          <ul
            class="mt-6 grid gap-3"
            style="--accent: var(--accent-2)"
          >
            <li
              v-for="(feature, featureIndex) in plan.features"
              :key="featureIndex"
              class="item-start flex gap-2"
            >
              <Icon
                name="lucide:check"
                class="mt-1 shrink-0 text-accent"
              />
              <span>{{ feature }}</span>
            </li>
          </ul>
        </div>
        <div class="mt-8">
          <UiButton
            :href="plan.contact_url || 'https://app.b10cks.com/'"
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            class="flex w-full"
          >
            {{ plan.contact_url ? 'Contact us' : plan.is_free ? 'Start free' : 'Select' }}
          </UiButton>
        </div>
      </div>
    </div>
  </section>
</template>
