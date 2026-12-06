/** Loads umami once the app is ready, so analytics never compete with the first paint. */
export default defineNuxtPlugin(() => {
  const { umamiWebsiteId, umamiScriptUrl } = useRuntimeConfig().public
  if (!umamiWebsiteId || !umamiScriptUrl) return

  onNuxtReady(() => {
    const script = document.createElement('script')
    script.src = umamiScriptUrl
    script.dataset.websiteId = umamiWebsiteId
    document.head.append(script)
  })
})
