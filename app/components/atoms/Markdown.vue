<script setup lang="ts">
import { marked } from 'marked'

const props = defineProps<{ content: string }>()

const { withVersion } = useContentVersion()

/** Tables get a focusable scroll wrapper, so a wide table scrolls on its own on small screens. */
const html = computed(() =>
  marked
    .parse(props.content, {
      async: false,
      walkTokens: (token) => {
        if (token.type === 'link') token.href = withVersion(token.href)
      },
    })
    .replaceAll('<table>', '<div class="table-scroll scroll-cue" tabindex="0"><table>')
    .replaceAll('</table>', '</table></div>')
)

/** Internal links navigate client-side, external ones open in a new tab. */
function onClick(event: MouseEvent) {
  const anchor = event.target instanceof Element ? event.target.closest('a') : null
  if (!anchor || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return

  const url = new URL(anchor.href, location.href)
  if (url.protocol === 'mailto:' || url.protocol === 'tel:') return

  event.preventDefault()
  if (url.host !== location.host) {
    window.open(url, '_blank', 'noopener')
    return
  }

  navigateTo(`${url.pathname}${url.search}${url.hash}`)
}
</script>

<template>
  <div
    class="prose"
    @click="onClick"
    v-html="html"
  />
</template>
