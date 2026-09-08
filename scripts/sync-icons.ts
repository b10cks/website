/**
 * Mirrors the b10cks space icon registry into `app/assets/icons/`.
 *
 * The registry is the source of truth: editors pick drawings there through `icon` fields, and the
 * stored value is `b10cks:<key>` — the same name Nuxt Icon resolves from this directory, because
 * `nuxt.config.ts` registers it as the `b10cks` custom collection. Keep the two in step by running
 * this whenever a drawing is added or changed.
 *
 * The delivery API has no icons endpoint, so this reads the management API and needs a personal
 * access token:
 *
 *   B10CKS_MGMT_TOKEN=… bun run icons:sync
 *
 * `social/` is left alone — those are code-owned brand marks, not editor content.
 */
const SPACE_ID = process.env.B10CKS_SPACE_ID ?? '01k119agamfvn54vb7tnjn87zr'
const API_URL = process.env.B10CKS_MGMT_URL ?? 'https://api.b10cks.com/mgmt/v1'
const TOKEN = process.env.B10CKS_MGMT_TOKEN

interface RegistryIcon {
  key: string
  name: string
  /** Registry-normalised: root `<svg>` stripped, its presentation attributes hoisted onto a `<g>`. */
  body: string
  width: number
  height: number
}

if (!TOKEN) {
  console.error('B10CKS_MGMT_TOKEN is not set.')
  process.exit(1)
}

const response = await fetch(`${API_URL}/spaces/${SPACE_ID}/icons?per_page=500`, {
  headers: { Authorization: `Bearer ${TOKEN}`, Accept: 'application/json' },
})

if (!response.ok) {
  console.error(`Registry request failed: ${response.status} ${response.statusText}`)
  process.exit(1)
}

const { data } = (await response.json()) as { data: RegistryIcon[] }
const dir = new URL('../app/assets/icons/', import.meta.url)

for (const icon of data) {
  /*
   * Written verbatim, with class attributes intact — `plate-accent`, `plate-face` and
   * `assembly-blocks` are the hooks the drawing animations hang off, so anything that rewrites
   * the body would silently kill them.
   */
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${icon.width} ${icon.height}">` +
    `${icon.body}</svg>\n`

  await Bun.write(new URL(`${icon.key}.svg`, dir), svg)
  console.log(`  ${icon.key}.svg`)
}

console.log(`\n${data.length} icon(s) synced from ${SPACE_ID}.`)
