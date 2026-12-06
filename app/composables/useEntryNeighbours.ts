import type { IBContent } from '@b10cks/client'

import type { PagerLink } from '~/components/molecules/EntryPager.vue'

/** The older and newer neighbours of an entry in a newest-first list, as pager links. */
export function useEntryNeighbours<T extends { title: string }>(
  entries: Ref<IBContent<T>[] | undefined>,
  id: string
) {
  const toContent = useContentPath()
  const toLink = (entry: IBContent<T> | undefined): PagerLink | undefined =>
    entry ? { title: entry.content.title, to: toContent(entry.full_slug) } : undefined

  const index = computed(() => (entries.value ?? []).findIndex((entry) => entry.id === id))
  const older = computed(() =>
    index.value >= 0 ? toLink(entries.value?.[index.value + 1]) : undefined
  )
  const newer = computed(() =>
    index.value > 0 ? toLink(entries.value?.[index.value - 1]) : undefined
  )

  return { older, newer }
}
