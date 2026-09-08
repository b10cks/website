/** One disclosure is open at a time; Escape returns focus to its trigger. */
function initNavigation(root) {
  const toggle = root.querySelector('.menu-toggle')
  const navigation = root.querySelector('.site-nav')
  const dropdowns = [...root.querySelectorAll('.nav-dropdown')]
  const mobile = matchMedia('(max-width: 800px)')
  function closeDropdowns(except) {
    dropdowns.forEach((item) => {
      if (item !== except) item.open = false
    })
  }
  function closeMenu() {
    toggle.setAttribute('aria-expanded', 'false')
    toggle.setAttribute('aria-label', 'Open menu')
    navigation.classList.remove('is-open')
    closeDropdowns()
  }
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true'
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    navigation.classList.toggle('is-open', open)
    if (!open) closeDropdowns()
  })
  let hoverTimer
  root.addEventListener('pointerleave', () => {
    if (mobile.matches) return
    hoverTimer = setTimeout(() => closeDropdowns(), 180)
  })
  root.addEventListener('pointerenter', () => clearTimeout(hoverTimer))
  dropdowns.forEach((item) => {
    item.addEventListener('pointerenter', (event) => {
      if (mobile.matches || event.pointerType !== 'mouse') return
      clearTimeout(hoverTimer)
      closeDropdowns(item)
      item.open = true
    })
    item.addEventListener('toggle', () => {
      if (item.open) closeDropdowns(item)
    })
  })
  document.addEventListener('click', (event) => {
    if (!root.contains(event.target)) closeMenu()
    else if (event.target.closest('a')) closeMenu()
  })
  root.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !root.contains(event.relatedTarget)) closeMenu()
  })
  root.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return
    const current = dropdowns.find((item) => item.open)
    if (current) {
      current.open = false
      current.querySelector('summary').focus()
    } else if (toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu()
      toggle.focus()
    }
  })
  mobile.addEventListener('change', closeMenu)
  const updateHeader = () => root.classList.toggle('is-scrolled', scrollY > 24)
  addEventListener('scroll', updateHeader, { passive: true })
  updateHeader()
}
const copyCommand = document.querySelector('.copy-command')
const installCommand = document.querySelector('#install-command')
const installFeedback = document.querySelector('.install-feedback')
copyCommand?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(installCommand.textContent.trim())
    installFeedback.textContent = 'Copied. Paste into your terminal.'
  } catch {
    installCommand.focus()
    const range = document.createRange()
    range.selectNodeContents(installCommand)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    installFeedback.textContent = 'Select and copy the command above.'
  }
})

initNavigation(document.querySelector('[data-component="navigation"]'))
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('in-view', entry.isIntersecting))
  },
  { threshold: 0.15 }
)
document.querySelectorAll('.technical-figure, .plate').forEach((item) => observer.observe(item))
const differences = document.querySelector('#only-differences')
differences?.addEventListener('change', () => {
  document.querySelectorAll('[data-same]').forEach((row) => (row.hidden = differences.checked))
})
