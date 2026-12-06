type RedirectEntry = { target: string; status_code: number }
type RedirectMap = Record<string, RedirectEntry>

let cache: RedirectMap | null = null
let cacheExpiresAt = 0
const CACHE_TTL_MS = 5 * 60 * 1000

async function fetchRedirects(): Promise<RedirectMap> {
  const now = Date.now()
  if (cache && now < cacheExpiresAt) return cache

  const apiUrl = (process.env.NUXT_B10CKS_API_URL || 'https://api.b10cks.com/api').replace(
    /\/+$/,
    ''
  )
  const token = process.env.NUXT_B10CKS_ACCESS_TOKEN || process.env.NUXT_B10CKS_API_TOKEN || ''

  const result: RedirectMap = {}
  let page = 1

  while (true) {
    const url = new URL(`${apiUrl}/v1/redirects`)
    url.searchParams.set('token', token)
    url.searchParams.set('per_page', '500')
    url.searchParams.set('page', String(page))

    const response = await $fetch<{
      data: Array<{ source: string; target: string; status_code: number }>
      meta?: { last_page?: number }
    }>(url.toString())

    for (const entry of response.data ?? []) {
      result[entry.source] = { target: entry.target, status_code: entry.status_code }
    }

    if (!response.meta?.last_page || page >= response.meta.last_page) break
    page++
  }

  cache = result
  cacheExpiresAt = now + CACHE_TTL_MS
  return result
}

export default defineEventHandler(async (event) => {
  const url = getRequestURL(event)
  const path = url.pathname

  if (
    path.startsWith('/api/') ||
    path.startsWith('/_nuxt/') ||
    path.startsWith('/__nuxt') ||
    path.includes('.')
  ) {
    return
  }

  // Block known attack/probe paths
  const lpath = path.toLowerCase()
  const blocked =
    lpath === '/phpmyadmin' ||
    lpath.startsWith('/phpmyadmin/') ||
    lpath === '/wp-login.php' ||
    lpath === '/wp-admin' ||
    lpath.startsWith('/wp-admin/') ||
    lpath.startsWith('/wp-content/') ||
    lpath.startsWith('/wp-includes/') ||
    lpath.startsWith('/wordpress/')
  if (blocked) {
    event.node.res.statusCode = 403
    event.node.res.end()
    return
  }

  if (url.searchParams.has('b10cks_vid')) return

  // CMS redirects map retired-locale pages to their English counterpart, so they go first
  try {
    const redirects = await fetchRedirects()
    const redirect = redirects[path]
    if (redirect) {
      return sendRedirect(event, redirect.target, redirect.status_code || 301)
    }
  } catch {
    // Silently fail; Nuxt handles the request normally
  }

  // Only en and de are served. Unmapped retired-locale URLs land on the English home page.
  if (/^\/(fr|it|es|nl|pl|pt)(\/|$)/.test(path)) {
    return sendRedirect(event, '/en', 301)
  }
})
