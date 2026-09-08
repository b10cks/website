import { randomBytes } from 'node:crypto'

import { setResponseHeader } from 'h3'

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (html, { event }) => {
    const nonce = randomBytes(16).toString('base64url')

    const addNonce = (s: string) => s.replaceAll('<script', `<script nonce="${nonce}"`)
    html.head = html.head.map(addNonce)
    html.bodyPrepend = html.bodyPrepend.map(addNonce)
    html.body = html.body.map(addNonce)
    html.bodyAppend = html.bodyAppend.map(addNonce)

    setResponseHeader(
      event,
      'Content-Security-Policy',
      [
        "default-src 'self'",
        `script-src 'self' 'nonce-${nonce}' https://insights.coderscantina.com`,
        // @nuxt/image emits a static onerror="this.setAttribute('data-error', 1)" on every <img> — nonces don't cover inline event-handler attributes
        "script-src-attr 'unsafe-hashes' 'sha256-bwK6T5wZVTANitXbrTsel7kl/PyCjCd/Dq5Qoz3imjM='",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: https: https://api.b10cks.com",
        "media-src 'self' https://api.b10cks.com",
        "connect-src 'self' https://api.b10cks.com https://insights.coderscantina.com",
        "font-src 'self' data: https:",
        "frame-ancestors https://app.b10cks.com https://b10cks.test",
      ].join('; ')
    )
  })
})
