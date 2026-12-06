import { createCssVariablesTheme, createHighlighterCore, type HighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'

export const highlightLanguages = ['ts', 'js', 'vue', 'php', 'bash', 'json', 'html'] as const
export type HighlightLanguage = (typeof highlightLanguages)[number]

const theme = createCssVariablesTheme({ name: 'b10cks', variablePrefix: '--shiki-' })

let highlighter: Promise<HighlighterCore> | undefined

/** One shared highlighter per server instance; grammars are loaded once. */
function getHighlighter() {
  highlighter ??= createHighlighterCore({
    themes: [theme],
    langs: [
      import('shiki/langs/typescript.mjs'),
      import('shiki/langs/javascript.mjs'),
      import('shiki/langs/vue.mjs'),
      import('shiki/langs/php.mjs'),
      import('shiki/langs/shellscript.mjs'),
      import('shiki/langs/json.mjs'),
      import('shiki/langs/html.mjs'),
    ],
    engine: createJavaScriptRegexEngine(),
  })
  return highlighter
}

const grammar: Record<HighlightLanguage, string> = {
  ts: 'typescript',
  js: 'javascript',
  vue: 'vue',
  php: 'php',
  bash: 'shellscript',
  json: 'json',
  html: 'html',
}

const cache = new Map<string, string>()

export async function highlight(code: string, language: HighlightLanguage) {
  const key = `${language}:${code}`
  const cached = cache.get(key)
  if (cached) return cached

  const html = (await getHighlighter()).codeToHtml(code, { lang: grammar[language], theme: 'b10cks' })
  if (cache.size > 200) cache.clear()
  cache.set(key, html)
  return html
}
