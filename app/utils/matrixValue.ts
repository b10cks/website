export type MatrixValue =
  | { kind: 'included' }
  | { kind: 'excluded' }
  | { kind: 'addon' }
  | { kind: 'text'; text: string }
  | { kind: 'empty' }

const INCLUDED = new Set(['yes', 'ja', 'included', 'enthalten', 'inklusive', 'true', '✓'])
const EXCLUDED = new Set(['no', 'nein', 'not included', 'nicht enthalten', 'false', '-', '—', '✗'])
const ADDON = new Set(['add-on', 'addon', 'add on', 'zubuchbar'])

/** Reads a comparison cell the way editors write it: yes, no, add-on or any short text. */
export function matrixValue(raw?: string): MatrixValue {
  const text = raw?.trim() ?? ''
  const normalized = text.toLowerCase()
  if (!text) return { kind: 'empty' }
  if (INCLUDED.has(normalized)) return { kind: 'included' }
  if (EXCLUDED.has(normalized)) return { kind: 'excluded' }
  if (ADDON.has(normalized)) return { kind: 'addon' }
  return { kind: 'text', text }
}
