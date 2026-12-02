// hx-confirm can't undo the change that triggered it, so a cancelled switch would stay flipped.
// This asks first, before htmx sees the change, and flips the switch back when cancelled.
document.addEventListener(
  'change',
  event => {
    const input = event.target
    if (!(input instanceof HTMLInputElement) || !input.dataset['confirmChange']) return
    if (!confirm(input.dataset['confirmChange'])) {
      event.stopImmediatePropagation()
      input.checked = !input.checked
    }
  },
  true,
)
