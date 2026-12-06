<script setup lang="ts">
import type { B10cksFragmentTerminal } from '~/b10cks/types'

/**
 * A command and its output. The command types out once the fragment scrolls into view, driven
 * by `v-reveal` and CSS alone, so it needs no hydration. Without JavaScript, with reduced motion
 * or for screen readers the full text is there from the start. Lines never wrap: a long command
 * scrolls sideways behind the scroll cue, like in a real terminal.
 */
const props = defineProps<{ block: B10cksFragmentTerminal }>()

const STEP = 38
const START = 350

const chars = computed(() => [...props.block.command])
const output = computed(() => props.block.output?.split('\n').filter(Boolean) ?? [])
const typed = computed(() => START + chars.value.length * STEP + 250)

function tone(line: string) {
  if (/^[✓✔]/.test(line)) return 'text-hue-green'
  if (/^(!|⚠|warn)/i.test(line)) return 'text-hue-amber'
  if (/^(✗|✖|error)/i.test(line)) return 'text-hue-rose'
  return 'text-ink-mute'
}
</script>

<template>
  <div
    v-reveal
    :style="{ '--typed': `${typed}ms`, '--step': `${STEP}ms` }"
  >
    <FragmentFrame
      :title="block.title"
      chrome="window"
    >
      <pre
        class="scroll-cue [scrollbar-width:none] overflow-x-auto overflow-y-hidden px-4 py-3.5 font-mono text-xs leading-[1.75] whitespace-pre"
        tabindex="0"
      ><code><span class="text-ink-faint select-none">{{ block.prompt || '$' }} </span><span class="sr-only">{{ block.command }}</span><span class="text-ink" aria-hidden="true"><span v-for="(char, i) in chars" :key="i" class="char" :style="{ '--d': `${START + i * STEP}ms` }"><span class="glyph">{{ char }}</span></span></span><span class="caret" aria-hidden="true" />
<template v-for="(line, i) in output" :key="i"><span :class="['line', tone(line)]" :style="{ '--l': i }">{{ line }}</span>
</template></code></pre>
    </FragmentFrame>
  </div>
</template>

<style scoped>
/*
 * Typing: every glyph fades in at its own delay, and a caret drawn on each character shows in
 * the moment before that character appears, so it walks along without moving any layout. The
 * resting caret takes over once the command is complete.
 */
.char {
  position: relative;
}

.char::before,
.caret {
  background: var(--color-brand-bright);
}

.char::before {
  content: '';
  position: absolute;
  inset: 0.15em 0;
  opacity: 0;
}

.caret {
  display: inline-block;
  width: 0.55em;
  height: 1.15em;
  margin-left: 2px;
  vertical-align: -0.2em;
  animation: var(--animate-caret);
}

:root[data-js] [data-reveal='out'] .glyph,
:root[data-js] [data-reveal='out'] .line,
:root[data-js] [data-reveal='out'] .caret {
  opacity: 0;
  animation: none;
}

[data-reveal='in'] .glyph {
  animation: appear 1ms var(--d) both;
}

[data-reveal='in'] .char::before {
  animation: hold var(--step) linear calc(var(--d) - var(--step));
}

[data-reveal='in'] .caret {
  animation:
    appear 1ms calc(var(--typed) - 250ms) both,
    caret 1.1s steps(1) calc(var(--typed) - 250ms) infinite;
}

[data-reveal='in'] .line {
  animation: rise 0.5s var(--ease-out) both;
  animation-delay: calc(var(--typed) + var(--l) * 140ms);
}

@keyframes appear {
  from {
    opacity: 0;
  }
}

@keyframes hold {
  from,
  to {
    opacity: 1;
  }
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
}

.line {
  display: inline-block;
}

@media (prefers-reduced-motion: reduce) {
  [data-reveal] .glyph,
  [data-reveal] .line,
  [data-reveal] .caret {
    opacity: 1 !important;
    animation: none !important;
  }

  [data-reveal] .char::before {
    animation: none !important;
  }
}
</style>
