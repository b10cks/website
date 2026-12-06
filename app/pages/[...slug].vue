<script setup lang="ts">
const route = useRoute()
const { locale } = useI18n()
const slug = Array.isArray(route.params.slug)
  ? route.params.slug.join('/')
  : route.params.slug || 'home'

const { version } = useContentVersion()
const { useContent } = useB10cksApi()
const { data: content } = await useContent(slug, {
  vid: version.value,
  language_iso: locale.value,
})

provide('content', content)
</script>

<template>
  <div>
    <NuxtLayout>
      <B10cksComponent
        v-if="content"
        v-bind="{
          block: { id: content.id, ...content.content },
          content: content,
        }"
      />
    </NuxtLayout>
  </div>
</template>
