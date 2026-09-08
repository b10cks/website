<template>
  <!--
    The page drawing, pinned to the viewport rather than to the document: hatched margins, content
    rails and the outer rule pair all run the full screen height and scroll with nothing. Painted
    from the layout so it also fills the strip behind the sticky header, which an in-flow frame
    inside <main> left blank.
  -->
  <div
    class="frame-layer content-full-width content-grid fixed -z-10"
    aria-hidden="true"
  >
    <div class="col-gutter-left bg-stripes" />
    <div class="col-gutter-right bg-stripes" />

    <div class="frame-rails" />

    <div class="page-frame content-full-width">
      <div class="page-frame-edge left-0 border-r" />
      <div class="page-frame-edge right-0 border-l" />
    </div>
  </div>
</template>
