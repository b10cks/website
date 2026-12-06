/** Accent colors cycled through for changelog and blog categories, in data-source order. */
export const CATEGORY_ACCENTS = [
  'var(--color-hue-green)',
  'var(--color-hue-amber)',
  'var(--color-hue-violet)',
  'var(--color-hue-rose)',
  'var(--color-brand-bright)',
] as const

export const categoryAccentAt = (index: number) =>
  CATEGORY_ACCENTS[index % CATEGORY_ACCENTS.length]!
