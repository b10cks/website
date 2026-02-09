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
</script>

<template>
  <NuxtPage />
</template>
