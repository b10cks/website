<script setup lang="ts">
import type { B10cksStory } from './types'

const props = defineProps<{ block: B10cksStory }>()

/* `==phrase==` is the editors' highlight syntax; marked leaves the resulting <mark> untouched. */
const quote = computed(() => props.block.quote.replace(/==(.+?)==/g, '<mark>$1</mark>'))
</script>

<template>
  <article
    v-editable="block"
    :class="[
      'flex flex-col p-6 sm:p-7',
      block.featured ? 'tone-color bg-background text-foreground md:row-span-2' : 'bg-background',
    ]"
  >
    <div class="flex items-center justify-between gap-4 text-xs text-muted-foreground">
      <span
        aria-hidden="true"
        class="grid size-8 shrink-0 place-items-center border border-border text-accent"
      >
        <Icon
          name="lucide:quote"
          class="size-4"
        />
      </span>
      <span
        v-if="block.label || block.badge"
        class="flex items-center gap-2.5"
      >
        <span
          v-if="block.label"
          v-editable-field="{ id: block.id, field: 'label' }"
          >{{ block.label }}</span
        >
        <span
          v-if="block.badge"
          v-editable-field="{ id: block.id, field: 'badge' }"
          class="border border-dashed border-border-strong px-1.5 py-0.5 font-mono text-[9px] tracking-wider text-muted-foreground uppercase"
          >{{ block.badge }}</span
        >
      </span>
    </div>

    <!-- eslint-disable-next-line vue/no-v-html -- editor markdown rendered by the Markdown component -->
    <Markdown
      v-editable-field="{ id: block.id, field: 'quote' }"
      :content="quote"
      :class="[
        'prose border-b border-border pb-5 text-pretty text-primary [&_mark]:bg-[color-mix(in_oklab,var(--accent)_25%,transparent)] [&_mark]:px-0.5 [&_mark]:text-inherit',
        block.featured
          ? 'mt-auto pt-10 text-[clamp(20px,2vw,26px)] leading-[1.4] font-medium tracking-[-0.015em]'
          : 'mt-7 text-[15.5px] leading-[1.6]',
      ]"
    />

    <footer class="mt-4 flex items-center gap-3">
      <span
        aria-hidden="true"
        class="size-[34px] shrink-0 rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-4))] opacity-85"
      />
      <div>
        <strong
          v-editable-field="{ id: block.id, field: 'name' }"
          class="block text-[13px] font-semibold text-primary"
          >{{ block.name }}</strong
        >
        <span
          v-if="block.role"
          v-editable-field="{ id: block.id, field: 'role' }"
          class="text-xs text-muted-foreground"
          >{{ block.role }}</span
        >
      </div>
    </footer>
  </article>
</template>
