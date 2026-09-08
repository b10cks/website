<script setup lang="ts">
withDefaults(defineProps<{ corners?: 'top' | 'bottom' | 'both' | 'none' }>(), { corners: 'both' })
</script>

<template>
  <div
    class="frame-layer content-full-width content-grid -z-10"
    aria-hidden="true"
  >
    <div class="col-gutter-left bg-stripes" />
    <div class="col-gutter-right bg-stripes" />

    <div class="frame-rails" />

    <div class="relative">
      <template v-if="corners === 'top' || corners === 'both'">
        <span class="reg-mark reg-mark-corner reg-mark-tl" />
        <span class="reg-mark reg-mark-corner reg-mark-tr" />
      </template>
      <template v-if="corners === 'bottom' || corners === 'both'">
        <span class="reg-mark reg-mark-corner reg-mark-bl" />
        <span class="reg-mark reg-mark-corner reg-mark-br" />
      </template>
    </div>

    <div class="page-frame content-full-width">
      <div class="page-frame-edge left-0 border-r" />
      <div class="page-frame-edge right-0 border-l" />
    </div>
  </div>
</template>
