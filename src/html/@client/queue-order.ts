import { onLoadWithAttr } from './on-load-with-attr.js'

const attrName = 'data-queue-order'

// Reorders the items by dragging their handle or with the left and right arrow keys, then submits
// the order form.
function init(list: HTMLElement) {
  const form = document.getElementById(list.getAttribute(attrName) ?? '')
  if (!(form instanceof HTMLFormElement)) return

  const item = (target: EventTarget | null) => {
    const element = (target as Element | null)?.closest<HTMLElement>('[data-queue-order] > *')
    return element?.parentElement === list ? element : null
  }
  const order = () => [...list.children].map(child => child.id).join()
  const save = () => {
    form.requestSubmit()
  }
  let dragged: HTMLElement | null = null
  let before = ''

  list.addEventListener('pointerdown', event => {
    const target = (event.target as Element).closest('[data-drag-handle]') && item(event.target)
    if (target) target.draggable = true
  })
  list.addEventListener('dragstart', event => {
    dragged = event.target as HTMLElement
    before = order()
    event.dataTransfer?.setData('text/plain', '')
    dragged.toggleAttribute('data-dragging', true)
  })
  list.addEventListener('dragover', event => {
    const over = item(event.target)
    if (!dragged || !over) return
    event.preventDefault()
    if (over === dragged) return
    const { left, width } = over.getBoundingClientRect()
    list.insertBefore(dragged, event.clientX < left + width / 2 ? over : over.nextSibling)
  })
  list.addEventListener('drop', event => {
    event.preventDefault()
  })
  list.addEventListener('dragend', () => {
    if (!dragged) return
    dragged.draggable = false
    dragged.removeAttribute('data-dragging')
    dragged = null
    if (order() !== before) save()
  })
  list.addEventListener('keydown', event => {
    const moved = item(event.target)
    if (!moved || event.target !== moved) return
    if (event.key === 'ArrowLeft' && moved.previousElementSibling) {
      moved.previousElementSibling.before(moved)
    } else if (event.key === 'ArrowRight' && moved.nextElementSibling) {
      moved.nextElementSibling.after(moved)
    } else {
      return
    }
    event.preventDefault()
    // moving the item blurs it; keep keyboard users where they were
    moved.focus()
    save()
  })
}

onLoadWithAttr(attrName, init)
