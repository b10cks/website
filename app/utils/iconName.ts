/** CMS icon values are `collection:name`; older entries store bare Lucide names. */
export function iconName(name: string) {
  return name.includes(':') ? name : `lucide:${name}`
}
