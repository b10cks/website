<script setup lang="ts">
import type { B10cksSimpletext } from '~/b10cks/types'

const props = defineProps<{ block: B10cksSimpletext; isFirst: boolean }>()

const wrapperClass = computed(() => {
  return [
    {
      '': '',
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    }[props.block.layout === 'side' ? 'left' : (props.block.align ?? 'left')],
    {
      default: 'space-y-6',
      side: 'grid gap-16 md:grid-cols-2',
    }[props.block.layout ?? 'default'],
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
      sm: 'text-2xl',
      md: 'text-3xl',
      lg: 'text-5xl',
      xl: 'text-7xl',
    })[props.block.size || 'md']
)

const bodyTextClass = computed(() => [
  {
    sm: 'text-base',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-2xl',
  }[props.block.size || 'md'],
  {
    left: '',
    center: 'mx-auto',
    right: 'ml-auto',
  }[props.block.align ?? 'left'],
])
</script>

<template>
  <section
    v-editable="block"
    :class="wrapperClass"
    :style="{ '--accent': `var(--${block.accent || 'muted'})` }"
  >
    <div
      v-if="block.subheader || block.header"
      :class="[block.layout === 'side' ? 'md:sticky md:top-20 md:col-span-1 md:mb-0 md:h-fit' : '']"
    >
      <p
        v-if="block.subheader"
        v-editable-field="{ id: block.id, field: 'subheader' }"
        :class="['mb-6 font-mono text-sm text-accent uppercase']"
      >
        {{ block.subheader }}
      </p>
      <component
        :is="isFirst ? 'h1' : 'h2'"
        v-if="block.header"
        v-editable-field="{ id: block.id, field: 'header' }"
        :class="['text-3xl font-bold text-balance text-primary', headerClass]"
      >
        {{ block.header }}
      </component>
    </div>
    <div
      v-if="block.bodytext || block.actions?.length"
      :class="[block.layout === 'side' ? 'md:col-span-1' : '']"
    >
      <Markdown
        v-if="block.bodytext"
        v-editable-field="{ id: block.id, field: 'bodytext' }"
        :content="block.bodytext"
        :class="['prose max-w-prose', bodyTextClass]"
      />
      <div
        v-if="block.actions?.length"
        :class="['flex flex-wrap gap-4', buttonClass, block.bodytext?.length ? 'mt-12' : '']"
      >
        <B10cksComponent
          v-for="btn in block.actions"
          :key="btn.id"
          :block="btn"
        />
      </div>
    </div>
  </section>
</template>

<style scoped></style>
