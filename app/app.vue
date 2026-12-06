<script setup lang="ts">
import fontUrl from '~/assets/fonts/BadVF.woff2?url'

const config = useRuntimeConfig().public
const localeHead = useLocaleHead()

useHead({
  link: [{ rel: 'preload', as: 'font', type: 'font/woff2', href: fontUrl, crossorigin: '' }],
})

if (config.umamiWebsiteId && config.umamiScriptUrl) {
  useHead({
    htmlAttrs: localeHead.value.htmlAttrs,
    script: [
      {
        defer: true,
        src: config.umamiScriptUrl,
        'data-website-id': config.umamiWebsiteId,
      },
    ],
  })
} else {
  useHead({
    htmlAttrs: localeHead.value.htmlAttrs,
  })
}

useSchemaOrg({
  '@type': 'Product',
  name: 'b10cks CMS',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.7',
    reviewCount: '11',
  },
  offers: [
    {
      availability: 'https://schema.org/InStock',
      name: 'Free',
      price: 0,
      priceCurrency: 'EUR',
    },
    {
      availability: 'https://schema.org/InStock',
      name: 'Essential',
      price: 25,
      priceCurrency: 'EUR',
    },
    {
      availability: 'https://schema.org/InStock',
      name: 'Growth',
      price: 75,
      priceCurrency: 'EUR',
    },
    {
      availability: 'https://schema.org/InStock',
      name: 'Pro',
      price: 175,
      priceCurrency: 'EUR',
    },
    {
      availability: 'https://schema.org/InStock',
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
