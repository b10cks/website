import { highlight, highlightLanguages, type HighlightLanguage } from '../utils/highlighter'

const MAX_CODE_LENGTH = 20_000

function isLanguage(value: unknown): value is HighlightLanguage {
  return highlightLanguages.includes(value as HighlightLanguage)
}

/** Highlights CMS code samples so the client never ships a grammar. */
export default defineEventHandler(async (event) => {
  const body = await readBody<{ code?: unknown; language?: unknown }>(event)
  const code = typeof body?.code === 'string' ? body.code : ''
  const language = isLanguage(body?.language) ? body.language : 'ts'

  if (!code || code.length > MAX_CODE_LENGTH) {
    throw createError({ statusCode: 422, statusMessage: 'Invalid code sample' })
  }

  return { html: await highlight(code, language) }
})
