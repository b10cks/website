<script setup lang="ts">
import type { B10cksSimpletext } from '~/b10cks/types'

const props = defineProps<{ block: B10cksSimpletext; isFirst: boolean }>()

const { elRef, isVisible } = useOnceVisible()

const wrapperClass = computed(() => {
  return [
    {
      '': '',
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    }[props.block.layout === 'side' ? 'left' : (props.block.align ?? 'left')],
    props.block.layout === 'side'
      ? 'grid gap-16 md:grid-cols-2'
      : props.block.size === 'xl'
        ? 'space-y-10'
        : 'space-y-6',
    {
      default: '',
      narrow: 'content-narrow',
      '2-8': 'col-start-2 col-end-13 md:col-start-2 md:col-end-10 lg:col-start-2 lg:col-end-8',
      '3-9': 'col-start-2 col-end-13 md:col-start-2 md:col-end-10 lg:col-start-3 lg:col-end-9',
      '4-10': 'col-start-2 col-end-13 md:col-start-2 md:col-end-10 lg:col-start-4 lg:col-end-10',
      '6-12': 'col-start-2 col-end-13 md:col-start-4 md:col-end-13 lg:col-start-6 lg:col-end-12',
      '7-13': 'col-start-2 col-end-13 md:col-start-4 md:col-end-13 lg:col-start-7 lg:col-end-12',
      '8-14': 'col-start-2 col-end-13 md:col-start-4 md:col-end-13 lg:col-start-8 lg:col-end-14',
    }[props.block.position ?? 'default'],
  ]
})

const buttonClass = computed(() => {
  return {
    '': '',
    left: 'justify-start',
    center: 'justify-center',
    right: 'md:justify-end',
  }[props.block.align ?? 'left']
})

const headerClass = computed(
  () =>
    ({
      sm: 'text-2xl leading-[1.2]',
      md: 'text-3xl leading-[1.15]',
      lg: 'text-[clamp(32px,3.75vw,48px)] leading-[1.08]',
      xl: 'text-[clamp(46px,6.75vw,86px)] leading-[1.02] tracking-[-0.05em]',
    })[props.block.size || 'md']
)

const bodyTextClass = computed(() => [
  {
    sm: 'text-base leading-[1.8]',
    md: 'text-[17px] leading-[1.8]',
    lg: 'text-[17px] leading-[1.75]',
    xl: 'max-w-[57ch] text-[clamp(16px,1.4vw,19px)] leading-[1.7]',
  }[props.block.size || 'md'],
  {
    left: '',
    center: 'mx-auto',
    right: 'ml-auto',
  }[props.block.align ?? 'left'],
])

const headerParts = computed(() => {
  const header = props.block.header
  const highlight = props.block.highlight?.trim()
  if (!header || !highlight) return null

  const at = header.indexOf(highlight)
  if (at === -1) return null

  return {
    before: header.slice(0, at),
    match: header.slice(at, at + highlight.length),
    after: header.slice(at + highlight.length),
  }
})
</script>

<template>
  <section
    ref="elRef"
    v-editable="block"
    :class="['fx-group', wrapperClass]"
    :data-visible="isVisible"
    :style="block.accent ? { '--accent': `var(--${block.accent})` } : undefined"
  >
    <div
      v-if="block.subheader || block.header"
      :class="[block.layout === 'side' ? 'md:sticky md:top-20 md:col-span-1 md:mb-0 md:h-fit' : '']"
    >
      <p
        v-if="block.subheader"
        v-editable-field="{ id: block.id, field: 'subheader' }"
        :class="[
          'fx-item',
          block.eyebrowStyle === 'accent' ? 'eyebrow-accent' : 'eyebrow',
          block.size === 'xl' ? 'mb-7' : 'mb-3.5',
        ]"
      >
        {{ block.subheader }}
      </p>
      <component
        :is="isFirst ? 'h1' : 'h2'"
        v-if="block.header"
        v-editable-field="{ id: block.id, field: 'header' }"
        :class="[
          'fx-item font-medium tracking-[-0.045em] text-balance whitespace-pre-line text-primary',
          headerClass,
        ]"
        style="--fx-i: 1"
      >
        <template v-if="headerParts"
          >{{ headerParts.before }}<span class="measured-word">{{ headerParts.match }}</span
          >{{ headerParts.after }}</template
        >
        <template v-else>{{ block.header }}</template>
      </component>
    </div>
    <div
      v-if="block.bodytext || block.actions?.length || block.note"
      :class="[block.layout === 'side' ? 'md:col-span-1' : '']"
    >
      <Markdown
        v-if="block.bodytext"
        v-editable-field="{ id: block.id, field: 'bodytext' }"
        :content="block.bodytext"
        :class="['prose fx-item max-w-prose', bodyTextClass]"
        style="--fx-i: 2"
      />
      <div
        v-if="block.actions?.length"
        :class="[
          'fx-item flex flex-wrap gap-4',
          buttonClass,
          block.bodytext?.length ? (block.size === 'xl' ? 'mt-11' : 'mt-9') : '',
        ]"
        style="--fx-i: 3"
      >
        <B10cksComponent
          v-for="btn in block.actions"
          :key="btn.id"
          :block="btn"
        />
      </div>
      <p
        v-if="block.note"
        v-editable-field="{ id: block.id, field: 'note' }"
        :class="[
          'fx-item font-mono text-[10px] leading-[1.8] tracking-[0.05em] text-muted-foreground uppercase',
          block.size === 'xl' ? 'mt-6' : 'mt-4',
        ]"
        style="--fx-i: 4"
      >
        {{ block.note }}
      </p>
    </div>
  </section>
</template>
