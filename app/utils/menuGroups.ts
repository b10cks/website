import type { B10cksMegaMenu, B10cksMenu, B10cksMenuitem } from '~/b10cks/types'

export type TopMenuItem = B10cksMenuitem | B10cksMegaMenu

export const isMegaMenu = (item: TopMenuItem): item is B10cksMegaMenu => item.block === 'megaMenu'

/** A mega menu's columns: its `menu` groups, then any loose items as one more group. */
export function menuGroups(item: B10cksMegaMenu): B10cksMenu[] {
  const groups: B10cksMenu[] = []
  const loose: B10cksMenuitem[] = []
  for (const child of item.items ?? []) {
    if (child.block === 'menu') groups.push(child)
    else loose.push(child)
  }
  return loose.length
    ? [...groups, { id: `${item.id}-loose`, block: 'menu', items: loose }]
    : groups
}
