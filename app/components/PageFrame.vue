<template>
  <!--
    The frame's side rules, pinned to the viewport so they run the full height behind every block
    and the strip behind the sticky header. Toned sections paint over them and redraw their own.
  -->
  <div
    class="frame-layer content-full-width content-grid fixed -z-10"
    aria-hidden="true"
  >
    <div class="col-rail frame-rails max-sm:hidden" />
  </div>
</template>
