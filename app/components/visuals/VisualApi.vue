<script setup lang="ts">
/** A delivery API round trip: the request, its timing, and the typed JSON that comes back. */
const { t } = await useB10cksTranslations()
</script>

<template>
  <div class="flex h-full flex-col font-mono text-[10.5px] leading-[1.7]">
    <div class="flex items-center gap-2 border-b border-line px-4 py-2.5">
      <span class="rounded-[3px] bg-hue-green/15 px-1.5 text-[9px] font-[600] text-hue-green">GET</span>
      <span class="truncate text-ink-soft">/v1/contents/home<span class="text-ink-faint">?language_iso=de</span></span>
      <span class="ml-auto flex shrink-0 items-center gap-1.5 font-sans text-[10px] text-ink-mute">
        <span class="size-1.5 animate-pulse-soft rounded-full bg-hue-green" />200 · 38 ms
      </span>
    </div>
    <pre class="flex-1 overflow-hidden px-4 py-3 text-ink-mute"><code><span class="text-ink-faint">{</span>
  <span class="text-brand-bright">"full_slug"</span>: <span class="text-hue-green">"home"</span>,
  <span class="text-brand-bright">"language_iso"</span>: <span class="text-hue-green">"de"</span>,
  <span class="text-brand-bright">"content"</span>: <span class="text-ink-faint">{</span>
    <span class="text-brand-bright">"body"</span>: <span class="text-ink-faint">[{</span>
      <span class="text-brand-bright">"block"</span>: <span class="text-hue-green">"hero"</span>,
      <span class="text-brand-bright">"title"</span>: <span class="text-hue-green">"{{ t('visual.editor.headline', 'Built for the way teams write.') }}"</span>,
      <span class="text-brand-bright">"actions"</span>: <span class="text-ink-faint">[ … ]</span>
    <span class="text-ink-faint">}]</span>
  <span class="text-ink-faint">}</span>
<span class="text-ink-faint">}</span></code></pre>
    <div class="flex gap-4 border-t border-line px-4 py-2 font-sans text-[10px] text-ink-faint">
      <span>{{ t('visual.api.cached', 'Edge cache: HIT') }}</span>
      <span>{{ t('visual.api.typed', 'Typed with b10cks generate types') }}</span>
    </div>
  </div>
</template>
