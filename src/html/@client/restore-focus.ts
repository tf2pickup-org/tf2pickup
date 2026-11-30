import htmx from './htmx'

// htmx restores focus after its own swaps, but the ws extension swaps via oobSwap, which doesn't.
let focused: Element | null = null

htmx.on('htmx:wsBeforeMessage', () => {
  focused = document.activeElement
})

htmx.on('htmx:wsAfterMessage', () => {
  const lost = focused
  focused = null
  if (!lost || lost.isConnected) return
  if (document.activeElement && document.activeElement !== document.body) return

  const href = lost.getAttribute('href')
  let el: Element | null = lost
  while (el) {
    const replacement = el.id ? document.getElementById(el.id) : null
    if (!replacement) {
      el = el.parentElement
      continue
    }
    const match =
      el === lost
        ? replacement
        : [
            href ? `[href="${CSS.escape(href)}"]` : '',
            'button:not([disabled]), input:not([disabled])',
            'a[href]',
          ]
            .filter(Boolean)
            .flatMap(selector => Array.from(replacement.querySelectorAll<HTMLElement>(selector)))
            .find(isFocusable)
    if (match && isFocusable(match)) {
      match.focus()
      return
    }
    el = replacement.parentElement
  }
})

function isFocusable(element: Element) {
  return (
    element instanceof HTMLElement &&
    element.offsetParent !== null &&
    getComputedStyle(element).visibility === 'visible'
  )
}
