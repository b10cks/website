<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    rails?: 'solid' | 'dashed' | 'none'
    gutter?: 'none' | 'hatch'
  }>(),
  { rails: 'solid', gutter: 'hatch' }
)

const needsMask = computed(() => props.rails !== 'solid')
</script>

<template>
  <div
    v-if="needsMask"
    class="frame-layer content-grid"
    aria-hidden="true"
  >
    <div class="frame-rails frame-rails-mask" />
  </div>

  <div
    v-if="rails === 'dashed'"
    class="frame-layer content-grid"
    aria-hidden="true"
  >
    <div class="frame-rails frame-rails-dashed" />
  </div>

  <div
    v-if="gutter === 'none'"
    class="frame-layer content-grid"
    aria-hidden="true"
  >
    <div class="col-gutter-left bg-background" />
    <div class="col-gutter-right bg-background" />
  </div>
</template>
