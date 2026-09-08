import { getMethod, getRequestHeader } from 'h3'

import { logger } from '../utils/logger'

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('error', (error, { event }) => {
    if (!event) return

    const statusCode = (error as { statusCode?: number }).statusCode
    if (statusCode !== 404) return

    logger.warn('404 Not Found', {
      path: event.path,
      method: getMethod(event),
      referer: getRequestHeader(event, 'referer') ?? null,
      userAgent: getRequestHeader(event, 'user-agent') ?? null,
    })
  })
})
