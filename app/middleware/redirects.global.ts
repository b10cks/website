const staticRedirects: Record<string, string> = {
  '/home': '/',
}

export default defineNuxtRouteMiddleware(async (to) => {
  // Draft previews show pages exactly where they are
  if (useContentVersion().isPreview.value) return

  const target = staticRedirects[to.path]
  if (target) {
    return navigateTo({ path: target, query: to.query })
  }

  const { useRedirects } = useB10cksApi()
  const { data: redirects } = await useRedirects()
  const redirect = redirects.value?.[to.path]
  if (redirect) {
    return navigateTo(
      { path: redirect.target, query: to.query },
      { redirectCode: redirect.status_code }
    )
  }
})
