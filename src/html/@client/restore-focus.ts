import htmx from './htmx'
import { isFocusable } from './is-focusable'
import { chatMarkup } from '../../queues/views/html/chat-markup.js'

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
  for (let el: Element | null = lost; el; el = el.parentElement) {
    if (!el.id) continue
    const replacement = document.getElementById(el.id)
    if (!replacement) continue
    const match =
      el === lost
        ? replacement
        : [href ? `[href="${CSS.escape(href)}"]` : '', 'button, input', 'a[href]']
            .filter(Boolean)
            .flatMap(selector => Array.from(replacement.querySelectorAll(selector)))
            .find(isFocusable)
    if (match && isFocusable(match)) {
      match.focus()
      return
    }
  }

  if (lost.closest(`#${chatMarkup.onlineListId}`)) {
    const fallback = [
      `[${chatMarkup.onlineSearchAttr}]`,
      `[data-tabs-select="${chatMarkup.onlineTabId}"]`,
    ]
      .map(selector => document.querySelector(selector))
      .find(isFocusable)
    fallback?.focus()
  }
})
