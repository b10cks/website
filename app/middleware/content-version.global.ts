/** Keeps `?b10cks_vid` in the address bar during a draft preview, whatever link led here. */
export default defineNuxtRouteMiddleware((to) => {
  const { version, isPreview, param } = useContentVersion()
  if (!isPreview.value || to.query[param] === version.value) return

  return navigateTo(
    { path: to.path, hash: to.hash, query: { ...to.query, [param]: version.value } },
    { replace: true }
  )
})
