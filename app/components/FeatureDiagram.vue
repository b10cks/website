<script setup lang="ts">
withDefaults(
  defineProps<{
    kind: 'blocks' | 'edit' | 'canvas' | 'history' | 'locales' | 'delivery'
    labels?: string[]
  }>(),
  { labels: () => [] }
)
const defaults: Record<string, string[]> = {
  blocks: ['hero', 'grid', '+ block'],
  edit: ['Make it yours.'],
  canvas: ['website', 'home', 'stories'],
  history: ['Draft', 'Review', 'Published'],
  locales: ['EN', 'Welcome', 'DE', 'Willkommen', 'FR', 'Bienvenue'],
  delivery: ['b10cks', 'web ↗', 'app ↗'],
}

const label = (kind: string, index: number, given: string[]) =>
  given[index] ?? defaults[kind]?.[index] ?? ''
</script>

<template>
  <div
    class="diagram"
    :data-kind="kind"
    aria-hidden="true"
  >
    <template v-if="kind === 'blocks'">
      <span class="node">{{ label(kind, 0, labels) }}</span>
      <span
        class="node"
        data-selected
        >{{ label(kind, 1, labels) }}</span
      >
      <span class="node">{{ label(kind, 2, labels) }}</span>
    </template>

    <template v-else-if="kind === 'edit'">
      <span
        class="node"
        data-selected
        >{{ label(kind, 0, labels) }}</span
      >
    </template>

    <template v-else-if="kind === 'canvas'">
      <span class="node">{{ label(kind, 0, labels) }}</span>
      <span class="wire" />
      <span class="branch">
        <span
          class="node"
          data-selected
          >{{ label(kind, 1, labels) }}</span
        >
        <span class="node">{{ label(kind, 2, labels) }}</span>
      </span>
    </template>

    <template v-else-if="kind === 'history'">
      <span class="revision"><i class="port" />{{ label(kind, 0, labels) }}</span>
      <span class="revision"><i class="port" />{{ label(kind, 1, labels) }}</span>
      <span
        class="revision"
        data-current
        ><i class="port" />{{ label(kind, 2, labels) }}</span
      >
    </template>

    <template v-else-if="kind === 'locales'">
      <span class="node">
        <span
          v-for="pair in [0, 2, 4]"
          :key="pair"
          class="locale"
        >
          <span>{{ label(kind, pair, labels) }}</span>
          <span>{{ label(kind, pair + 1, labels) }}</span>
          <i />
        </span>
      </span>
    </template>

    <template v-else>
      <span
        class="node"
        data-selected
        >{{ label(kind, 0, labels) }}</span
      >
      <span class="wire" />
      <span class="port" />
      <span class="wire" />
      <span class="endpoints">
        <span class="node">{{ label(kind, 1, labels) }}</span>
        <span class="node">{{ label(kind, 2, labels) }}</span>
      </span>
    </template>
  </div>
</template>
