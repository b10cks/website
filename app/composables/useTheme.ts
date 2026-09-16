export type Theme = 'light' | 'dark'

/**
 * Colour scheme state. An explicit choice is stored in a cookie so the server renders the right
 * palette on the next visit; without one the OS preference wins, applied by CSS alone. The
 * `preferred` mirror only exists so the switch can show the right icon before a choice is made.
 */
export function useTheme() {
  const chosen = useCookie<Theme | null>('b10cks-theme', {
    default: () => null,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365,
  })
  const preferred = useState<Theme>('theme-preferred', () => 'dark')
  const current = computed(() => chosen.value ?? preferred.value)

  onMounted(() => {
    const media = matchMedia('(prefers-color-scheme: light)')
    const read = () => {
      preferred.value = media.matches ? 'light' : 'dark'
    }
    read()
    media.addEventListener('change', read)
    onUnmounted(() => media.removeEventListener('change', read))
  })

  const toggle = () => {
    chosen.value = current.value === 'dark' ? 'light' : 'dark'
  }

  return { chosen, current, toggle }
}
