<script setup lang="ts">
withDefaults(
  defineProps<{
    rails?: 'solid' | 'dashed' | 'none'
    /** Redraw the rails locally, for sections whose own surface covers the page frame. */
    paint?: boolean
  }>(),
  { rails: 'solid', paint: false }
)
</script>

<template>
  <div
    v-if="rails !== 'solid' || paint"
    class="frame-layer content-grid"
    aria-hidden="true"
  >
    <div
      :class="[
        'col-rail frame-rails max-sm:hidden',
        rails === 'dashed' && 'frame-rails-dashed',
        rails === 'none' && 'frame-rails-mask',
      ]"
    />
  </div>
</template>
