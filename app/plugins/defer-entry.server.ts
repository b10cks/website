/**
 * Starts the client app after the first contentful paint instead of during HTML parsing. The
 * server HTML is complete without JavaScript, so nothing visible waits for it, and the app
 * scripts no longer compete with the document, CSS and font for bandwidth and main thread before
 * the first paint. Hydration starts once the first frame is on screen, plus the script download.
 *
 * The entry `<script type="module" src>` becomes an inline loader. It is the only module script
 * in the head; its static imports carry no modulepreload hints (see `build:manifest` in
 * nuxt.config), so they are requested once the entry runs. Browsers without paint timing load
 * the app after the first animation frame. Chrome reports no paint timing for pages loaded in a
 * background tab, so a 3 s timeout loads the app in any case.
 *
 * A dynamically added module script runs as soon as it arrives, not after parsing. It can
 * otherwise start before the payload and config scripts at the end of the body exist, so the
 * loader also waits for DOMContentLoaded.
 */
const loader = (src: string) =>
  `(()=>{let d;const a=()=>{const s=document.createElement('script');` +
  `s.type='module';s.crossOrigin='';s.src=${JSON.stringify(src)};document.head.append(s)};` +
  `const l=()=>{if(d)return;d=1;document.readyState==='loading'?` +
  `document.addEventListener('DOMContentLoaded',a,{once:true}):a()};` +
  `setTimeout(l,3e3);if(PerformanceObserver.supportedEntryTypes?.includes('paint'))new PerformanceObserver((e,o)=>{` +
  `if(e.getEntriesByName('first-contentful-paint').length){o.disconnect();l()}` +
  `}).observe({type:'paint',buffered:true});else requestAnimationFrame(()=>setTimeout(l))})()`

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.ssrContext?.head.hooks?.hook('tags:resolve', ({ tags }) => {
    for (const tag of tags) {
      const { type, src } = tag.props
      if (tag.tag !== 'script' || type !== 'module' || typeof src !== 'string') continue

      tag.props = {}
      tag.innerHTML = loader(src)
    }
  })
})
