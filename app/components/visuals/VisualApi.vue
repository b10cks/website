<script setup lang="ts">
/**
 * A delivery API round trip: the request, its timing, and the typed JSON that comes back. Long
 * lines fade out at the right edge like in an editor instead of wrapping.
 */
const { t } = await useB10cksTranslations()
const { locale } = useI18n()
</script>

<template>
  <div class="flex h-full flex-col font-mono text-[11px] leading-[1.6] @lg:text-[12px]">
    <div class="flex items-center gap-2 border-b border-line px-4 py-2.5">
      <span
        class="shrink-0 rounded-[3px] bg-hue-green/15 px-1.5 text-[11px] font-[600] text-hue-green"
        >GET</span
      >
      <span class="truncate text-ink"
        >/api/v1/contents/home<span class="text-ink-mute"
          >?language_iso={{ locale }}&amp;vid=published</span
        ></span
      >
      <span class="ml-auto flex shrink-0 items-center gap-1.5 font-sans text-[11px] text-ink-soft">
        <span class="size-1.5 animate-pulse-soft rounded-full bg-hue-green" />200 · 38 ms
      </span>
    </div>
    <pre
      class="mask-fade-r flex-1 overflow-hidden px-4 py-3 text-ink-soft"
    ><code><span class="text-ink-mute">{ "data": {</span>
  <span class="text-brand-bright">"full_slug"</span>: <span class="text-hue-green">"home"</span>,
  <span class="text-brand-bright">"language_iso"</span>: <span class="text-hue-green">"{{ locale }}"</span>,
  <span class="text-brand-bright">"content"</span>: <span class="text-ink-mute">{</span>
    <span class="text-brand-bright">"body"</span>: <span class="text-ink-mute">[{</span>
      <span class="text-brand-bright">"block"</span>: <span class="text-hue-green">"hero"</span>,
      <span class="text-brand-bright">"title"</span>: <span class="text-hue-green">"{{ t('visual.editor.headline', 'Built for the way teams write.') }}"</span>,
      <span class="text-brand-bright">"actions"</span>: <span class="text-ink-mute">[ … ]</span>
    <span class="text-ink-mute">}]</span>
  <span class="text-ink-mute">}</span>
<span class="text-ink-mute">} }</span></code></pre>
    <div class="flex gap-4 border-t border-line px-4 py-2 font-sans text-[11px] text-ink-mute">
      <span>{{ t('visual.api.cached', 'Edge cache: HIT') }}</span>
      <span class="truncate @max-md:hidden">{{
        t('visual.api.typed', 'Typed with b10cks generate types')
      }}</span>
    </div>
  </div>
</template>
