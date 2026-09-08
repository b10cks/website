<script setup lang="ts">
/** Registration crosshairs where the page rails meet the start of the content or the end of the footer. */
defineProps<{ edge: 'top' | 'bottom' }>()
</script>

<template>
  <div
    class="frame-layer content-full-width content-grid"
    aria-hidden="true"
  >
    <div class="relative">
      <template v-if="edge === 'top'">
        <span class="reg-mark reg-mark-corner reg-mark-tl" />
        <span class="reg-mark reg-mark-corner reg-mark-tr" />
      </template>
      <template v-else>
        <span class="reg-mark reg-mark-corner reg-mark-bl" />
        <span class="reg-mark reg-mark-corner reg-mark-br" />
      </template>
    </div>
  </div>
</template>
