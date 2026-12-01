import { secondsToMilliseconds } from 'date-fns'
import htmx from './htmx'
import { isFocusable } from './is-focusable'
import { onLoadWithAttr } from './on-load-with-attr'
import { mobile } from './mobile'
import { chatMarkup } from '../../queues/views/html/chat-markup.js'

const openerSelector = `[${chatMarkup.openerAttr}]`
const sheetSelector = `#${chatMarkup.sheetId}`
const openSheetSelector = `${sheetSelector}[${chatMarkup.openAttr}]`
const closeSelector = `[${chatMarkup.closeAttr}]`
const searchSelector = `[${chatMarkup.onlineSearchAttr}]`
const composerSelector = `[${chatMarkup.composerInputAttr}]`
let opener: HTMLButtonElement | undefined

// CloseWatcher handles Android's system Back without creating an HTMX history entry.
type CloseWatcher = EventTarget & { destroy(): void }
const CloseWatcher = (window as Window & { CloseWatcher?: new () => CloseWatcher }).CloseWatcher
let closeWatcher: CloseWatcher | undefined
let layoutObserver: ResizeObserver | undefined

function updateViewport(sheet: HTMLElement) {
  const viewport = window.visualViewport
  if (!viewport) return
  const inset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
  sheet.style.setProperty('--queue-viewport-height', `${viewport.height}px`)
  sheet.style.setProperty('--queue-keyboard-inset', `${inset}px`)
}

function updateToolbar(sheet: HTMLElement) {
  const bottom = document.getElementById('queue-toolbar')?.getBoundingClientRect().bottom ?? 0
  sheet.style.setProperty('--queue-sheet-top', `${Math.min(bottom, window.innerHeight * 0.6)}px`)
}

function filterPlayers(sheet: HTMLElement) {
  const list = sheet.querySelector(`#${chatMarkup.onlineListId}`)
  const search = sheet.querySelector<HTMLInputElement>(searchSelector)
  const empty = sheet.querySelector<HTMLElement>(`[${chatMarkup.onlineEmptyAttr}]`)
  const noMatch = sheet.querySelector<HTMLElement>(`[${chatMarkup.onlineNoMatchAttr}]`)
  if (!list || !search || !empty || !noMatch) return

  const rows = list.querySelectorAll<HTMLLIElement>('li')
  const query = mobile.matches ? search.value.trim() : ''
  const normalizedQuery = query.toLocaleLowerCase()
  search.hidden = rows.length < 10 && !query && document.activeElement !== search
  search.placeholder = `Search ${rows.length} players`
  empty.hidden = rows.length !== 0 || query !== ''
  let matches = 0
  for (const row of rows) {
    const name = row.querySelector(`.${chatMarkup.onlineNameClass}`)?.textContent ?? ''
    row.hidden = !name.toLocaleLowerCase().includes(normalizedQuery)
    if (!row.hidden) matches++
    const you = row.querySelector<HTMLElement>(`.${chatMarkup.onlineYouClass}`)
    if (you) {
      you.hidden =
        row.querySelector('a')?.getAttribute('href') !==
        `${chatMarkup.playerHrefPrefix}${sheet.getAttribute(chatMarkup.viewerAttr)}`
    }
  }
  noMatch.hidden = !query || matches > 0
  noMatch.textContent = noMatch.hidden ? '' : `No one online matches ‘${query}’`
  list.dispatchEvent(new Event('scroll'))
}

function updateComposer(sheet: HTMLElement) {
  const composer = sheet.querySelector<HTMLInputElement>(composerSelector)
  if (composer) {
    composer.placeholder = mobile.matches ? 'Write a message…' : 'Send message...'
  }
}

function closeSheet(sheet: HTMLElement, restoreFocus = true) {
  closeWatcher?.destroy()
  closeWatcher = undefined
  layoutObserver?.disconnect()
  layoutObserver = undefined
  sheet.removeAttribute(chatMarkup.openAttr)
  sheet.removeAttribute('data-expanded')
  sheet.removeAttribute('role')
  sheet.removeAttribute('aria-label')
  sheet.removeAttribute('aria-modal')
  opener?.setAttribute('aria-expanded', 'false')
  if (restoreFocus) opener?.focus({ preventScroll: true })
  opener = undefined
  const search = sheet.querySelector<HTMLInputElement>(searchSelector)
  if (search) search.value = ''
  filterPlayers(sheet)
  sheet.dispatchEvent(new Event('queue-sheet:change', { bubbles: true }))
}

function openSheet(sheet: HTMLElement, button: HTMLButtonElement) {
  if (!mobile.matches || sheet.hasAttribute(chatMarkup.openAttr)) return
  const tab =
    button.getAttribute(chatMarkup.openerAttr) === chatMarkup.chatOpener
      ? chatMarkup.chatTabId
      : chatMarkup.onlineTabId
  const menu = document.getElementById('toggle-nav-menu')
  if (menu?.getAttribute('aria-expanded') === 'true') menu.click()

  opener = button
  updateToolbar(sheet)
  updateViewport(sheet)
  layoutObserver = new ResizeObserver(() => {
    updateToolbar(sheet)
  })
  for (const region of document.querySelectorAll('.queue-alerts, #queue-toolbar')) {
    layoutObserver.observe(region)
  }
  sheet.setAttribute(chatMarkup.openAttr, '')
  sheet.setAttribute('role', 'dialog')
  sheet.setAttribute('aria-label', 'Chat and online players')
  sheet.setAttribute('aria-modal', 'true')
  button.setAttribute('aria-expanded', 'true')
  sheet.querySelector<HTMLButtonElement>(`[data-tabs-select="${tab}"]`)?.click()
  sheet.querySelector<HTMLButtonElement>(closeSelector)?.focus({ preventScroll: true })
  sheet.dispatchEvent(new Event('queue-sheet:open'))

  if (CloseWatcher) {
    closeWatcher = new CloseWatcher()
    closeWatcher.addEventListener(
      'close',
      () => {
        closeSheet(sheet)
      },
      { once: true },
    )
  }
}

function enableGestures(sheet: HTMLElement) {
  const handle = sheet.querySelector<HTMLElement>(`[${chatMarkup.handleAttr}]`)
  let startY = 0
  handle?.addEventListener('pointerdown', event => {
    startY = event.clientY
    handle.setPointerCapture(event.pointerId)
  })
  handle?.addEventListener('pointerup', event => {
    if (!handle.hasPointerCapture(event.pointerId)) return
    const distance = event.clientY - startY
    if (distance < -32) {
      sheet.setAttribute('data-expanded', '')
    } else if (distance > 32) {
      closeSheet(sheet)
    }
  })

  const adminChat = sheet.querySelector<HTMLElement>(
    `#${chatMarkup.chatId}[${chatMarkup.adminAttr}]`,
  )
  if (!adminChat) return
  let press: ReturnType<typeof setTimeout> | undefined
  let pressStart: PointerEvent | undefined
  let revealPointer: number | undefined
  function cancelPress() {
    clearTimeout(press)
    pressStart = undefined
  }
  function abortPress() {
    cancelPress()
    revealPointer = undefined
  }
  adminChat.addEventListener('pointerdown', (event: PointerEvent) => {
    if (pressStart) {
      abortPress()
      return
    }
    revealPointer = undefined
    if (!mobile.matches || event.pointerType !== 'touch') return
    if (
      !(event.target instanceof Element) ||
      event.target.closest(`.${chatMarkup.deleteButtonClass}`)
    )
      return
    adminChat.querySelector('[data-delete-revealed]')?.removeAttribute('data-delete-revealed')
    const message = event.target.closest(`.${chatMarkup.messageClass}`)
    if (!message) return
    pressStart = event
    press = setTimeout(() => {
      message.setAttribute('data-delete-revealed', '')
      revealPointer = event.pointerId
    }, secondsToMilliseconds(0.5))
  })
  adminChat.addEventListener('pointermove', (event: PointerEvent) => {
    if (
      event.pointerId === pressStart?.pointerId &&
      Math.hypot(event.clientX - pressStart.clientX, event.clientY - pressStart.clientY) > 10
    ) {
      abortPress()
    }
  })
  adminChat.addEventListener('pointerup', (event: PointerEvent) => {
    if (event.pointerId === pressStart?.pointerId) cancelPress()
  })
  adminChat.addEventListener('pointercancel', (event: PointerEvent) => {
    if (event.pointerId === pressStart?.pointerId || event.pointerId === revealPointer) {
      abortPress()
    }
  })
  adminChat.addEventListener(
    'click',
    (event: MouseEvent) => {
      if (revealPointer === undefined) return
      const pointer = revealPointer
      revealPointer = undefined
      const fromReveal =
        event instanceof PointerEvent ? event.pointerId === pointer : event.detail > 0
      if (!fromReveal) return
      event.preventDefault()
      event.stopPropagation()
    },
    { capture: true },
  )
  adminChat.addEventListener('contextmenu', event => {
    if (mobile.matches && pressStart) event.preventDefault()
  })
}

onLoadWithAttr(chatMarkup.sheetAttr, sheet => {
  updateComposer(sheet)
  enableGestures(sheet)
  if (!mobile.matches) {
    // Wait for tabs.ts to reveal #tab-chat; focusing a display:none input is a no-op.
    queueMicrotask(() => {
      sheet.querySelector<HTMLInputElement>(composerSelector)?.focus({ preventScroll: true })
    })
  }

  sheet.addEventListener('focusin', event => {
    if (mobile.matches && event.target instanceof HTMLInputElement) {
      sheet.setAttribute('data-expanded', '')
    }
  })
  sheet.addEventListener('input', event => {
    if (event.target instanceof Element && event.target.matches(searchSelector)) {
      filterPlayers(sheet)
    }
  })
  sheet.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return
    if (event.target.closest(closeSelector)) closeSheet(sheet)
    if (event.target.closest('[data-tabs-select]')) {
      sheet.querySelectorAll('[data-tabs-select]').forEach(tab => {
        tab.setAttribute('aria-pressed', String(tab.classList.contains('active')))
      })
      filterPlayers(sheet)
      sheet.dispatchEvent(new Event('queue-sheet:change', { bubbles: true }))
    }
  })
})

htmx.onLoad(element => {
  if (!(element instanceof Element)) return
  const list =
    element.id === chatMarkup.onlineListId
      ? element
      : element.querySelector(`#${chatMarkup.onlineListId}`)
  const sheet = list?.closest<HTMLElement>(sheetSelector)
  if (sheet) filterPlayers(sheet)
})

document.addEventListener('click', event => {
  if (!(event.target instanceof Element)) return
  const sheet = document.querySelector<HTMLElement>(sheetSelector)
  if (!sheet) return
  const button = event.target.closest<HTMLButtonElement>(openerSelector)
  if (button) openSheet(sheet, button)
  if (event.target.matches(`[${chatMarkup.scrimAttr}]`)) closeSheet(sheet)
})

document.addEventListener('keydown', event => {
  const sheet = document.querySelector<HTMLElement>(openSheetSelector)
  if (!sheet || event.defaultPrevented || document.querySelector('dialog:modal')) return
  if (event.key === 'Escape') {
    event.preventDefault()
    closeSheet(sheet)
  }
  if (event.key === 'Tab') {
    const stops = Array.from(sheet.querySelectorAll('button, a[href], input')).filter(isFocusable)
    const first = stops.at(0)
    const last = stops.at(-1)
    const target = event.shiftKey ? last : first
    const boundary = event.shiftKey ? first : last
    if (!sheet.contains(document.activeElement) || document.activeElement === boundary) {
      event.preventDefault()
      target?.focus()
    }
  }
})

mobile.addEventListener('change', () => {
  const sheet = document.querySelector<HTMLElement>(sheetSelector)
  if (!sheet) return
  if (!mobile.matches && sheet.hasAttribute(chatMarkup.openAttr)) closeSheet(sheet, false)
  updateComposer(sheet)
  filterPlayers(sheet)
  sheet.dispatchEvent(new Event('queue-sheet:change', { bubbles: true }))
})

function syncViewport() {
  const sheet = document.querySelector<HTMLElement>(openSheetSelector)
  if (!sheet) return
  updateToolbar(sheet)
  updateViewport(sheet)
}

window.visualViewport?.addEventListener('resize', syncViewport)
window.visualViewport?.addEventListener('scroll', syncViewport)

htmx.onLoad(element => {
  if (!(element instanceof HTMLElement)) return
  const toolbar = element.id === 'queue-toolbar' ? element : element.querySelector('#queue-toolbar')
  if (toolbar) layoutObserver?.observe(toolbar)
})

htmx.on('htmx:beforeCleanupElement', event => {
  const target = event.target
  if (target instanceof HTMLElement && target.matches(openSheetSelector)) {
    closeSheet(target, false)
  }
})
