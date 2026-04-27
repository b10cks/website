<script setup lang="ts">
const config = useRuntimeConfig().public

if (config.umamiWebsiteId && config.umamiScriptUrl) {
  useHead({
    script: [
      {
        defer: true,
        src: config.umamiScriptUrl,
        'data-website-id': config.umamiWebsiteId,
      },
    ],
  })
}

useSchemaOrg({
  '@type': 'Product',
  name: 'b10cks CMS',
  offers: [
    {
      name: 'Free',
      price: 0,
      priceCurrency: 'EUR',
    },
    {
      name: 'Essential',
      price: 25,
      priceCurrency: 'EUR',
    },
    {
      name: 'Growth',
      price: 75,
      priceCurrency: 'EUR',
    },
    {
      name: 'Pro',
      price: 175,
      priceCurrency: 'EUR',
    },
    {
      name: 'Scale',
      price: 350,
      priceCurrency: 'EUR',
    },
  ],
  description:
    'A headless CMS for structured content, reusable blocks, and multi-channel publishing.',
  brand: {
    '@type': 'Brand',
    name: 'b10cks',
  },
  manufacturer: {
    '@type': 'Organization',
    name: 'b10cks CMS',
    url: process.env.NUXT_PUBLIC_APP_URL,
  },
  category: 'Headless CMS',
  url: process.env.NUXT_PUBLIC_APP_URL,
  image: ['/favicon.svg'],
})
</script>

<template>
  <NuxtPage />
</template>
