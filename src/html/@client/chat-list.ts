import htmx from './htmx'
import { onLoadWithAttr } from './on-load-with-attr'
import { mobile } from './mobile'
import { chatMarkup } from '../../queues/views/html/chat-markup.js'
import { storedMention } from '../../chat/stored-mention.js'

// The queue chat list: folds live messages into their day, tracks what the viewer has not
// read yet, and marks the viewer's own mentions. mention-notification.ts owns the sound and
// the title star; it hears about reads through the `chat:read` event.

const chatStates = new WeakMap<HTMLElement, { isAtBottom(): boolean; clearUnread(): void }>()

function currentChatState() {
  const chat = document.getElementById(chatMarkup.chatId)
  return chat ? chatStates.get(chat) : undefined
}

function isChatVisible(): boolean {
  const tab = document.querySelector(`[data-tabs-select="${chatMarkup.chatTabId}"]`)
  const active = tab?.classList.contains('active') ?? false
  const sheetOpen = document.querySelector(`#${chatMarkup.sheetId}[${chatMarkup.openAttr}]`)
  return active && (!mobile.matches || Boolean(sheetOpen))
}

export function isUserReadingChat(): boolean {
  return (
    document.visibilityState === 'visible' &&
    isChatVisible() &&
    (!mobile.matches || (currentChatState()?.isAtBottom() ?? true))
  )
}

export function clearChatUnread() {
  currentChatState()?.clearUnread()
}

const sentAt = (message: Element) => Number(message.getAttribute(chatMarkup.sentAtAttr))
const mentionOf = (viewer: string) =>
  `a.${storedMention.className}[href="${storedMention.hrefPrefix}${viewer}"]`

// Every live chat message arrives in a day group of its own. Fold it into the group already
// shown for that day, or move it to where its day belongs, so delivery order never matters.
htmx.onLoad(day => {
  if (
    !(day instanceof HTMLElement) ||
    !day.matches(`#${chatMarkup.messageListId} > .${chatMarkup.dayClass}`)
  )
    return

  const list = day.parentElement!
  const existing = [...list.children].find(other => other !== day && other.id === day.id)
  if (existing) {
    existing
      .querySelector(`.${chatMarkup.dateSeparatorClass}`)!
      .replaceWith(day.querySelector(`.${chatMarkup.dateSeparatorClass}`)!)
    const messages = existing.querySelector(`.${chatMarkup.dayMessagesClass}`)!
    day.querySelectorAll(`.${chatMarkup.messageClass}`).forEach(message => {
      if ([...messages.children].some(other => other.id === message.id)) return
      const older = [...messages.children].find(other => sentAt(other) < sentAt(message))
      messages.insertBefore(message, older ?? null)
    })
    day.remove()
  } else {
    // ponytail: chat-day-<yyyy-MM-dd> ids sort chronologically; the history loader has no id,
    // so it stays last
    const older = [...list.children].find(other => other !== day && other.id < day.id)
    list.insertBefore(day, older ?? null)
  }
})

onLoadWithAttr(chatMarkup.chatAttr, chat => {
  if (chatStates.has(chat)) return
  const sheet = chat.closest<HTMLElement>(`#${chatMarkup.sheetId}`)
  const count = sheet?.querySelector<HTMLElement>(`[${chatMarkup.unreadCountAttr}]`)
  const pill = chat.querySelector<HTMLButtonElement>(`[${chatMarkup.newMessagesAttr}]`)
  const opener = document.querySelector<HTMLButtonElement>(
    `[${chatMarkup.openerAttr}="${chatMarkup.chatOpener}"]`,
  )
  const badge = opener?.querySelector<HTMLElement>(`[${chatMarkup.badgeAttr}]`)
  const messageList = () => chat.querySelector<HTMLElement>(`#${chatMarkup.messageListId}`)
  if (!sheet || !count || !pill || !opener || !badge) return

  const viewer = sheet.getAttribute(chatMarkup.viewerAttr) ?? undefined
  const unread = new Set<string>()
  const rowsIn = (node: Node) =>
    node instanceof Element
      ? node.matches(`.${chatMarkup.messageClass}`)
        ? [node]
        : Array.from(node.querySelectorAll(`.${chatMarkup.messageClass}`))
      : []
  let readUntil = Math.max(0, ...rowsIn(chat).map(sentAt))
  const mentionsViewer = (id: string) =>
    viewer !== undefined && document.getElementById(id)?.querySelector(mentionOf(viewer)) != null
  const markMentions = (root: Element) => {
    if (!viewer) return
    root.querySelectorAll(mentionOf(viewer)).forEach(mention => {
      mention.classList.add(chatMarkup.mentionMeClass)
    })
  }
  const isAtBottom = () => (messageList()?.scrollTop ?? 0) >= -8

  const renderUnread = () => {
    const visible = isChatVisible()
    count.hidden = unread.size === 0
    count.textContent = String(unread.size)
    pill.hidden = unread.size === 0 || !visible || isAtBottom()
    pill.textContent = `${unread.size} new ${unread.size === 1 ? 'message' : 'messages'} ↓`

    const mentioned = [...unread].some(mentionsViewer)
    badge.hidden = unread.size === 0
    badge.toggleAttribute(chatMarkup.badgeMentionAttr, mentioned)
    badge.textContent = mentioned ? '@' : ''
    opener.ariaLabel = mentioned
      ? 'Open chat, new mention'
      : unread.size
        ? 'Open chat, unread messages'
        : 'Open chat'
  }

  function readIfAtBottom() {
    if (isUserReadingChat()) {
      clearUnread()
      document.dispatchEvent(new Event('chat:read'))
    } else {
      renderUnread()
    }
  }

  function jumpToNewest() {
    const list = messageList()
    if (list) list.scrollTop = 0 // The chat list is column-reverse.
    readIfAtBottom()
  }

  function clearUnread() {
    for (const id of unread) {
      const message = document.getElementById(id)
      if (message) readUntil = Math.max(readUntil, sentAt(message))
    }
    unread.clear()
    renderUnread()
  }

  chatStates.set(chat, { isAtBottom, clearUnread })
  pill.addEventListener('click', jumpToNewest)
  chat.addEventListener('scroll', readIfAtBottom, true)
  sheet.addEventListener('queue-sheet:change', readIfAtBottom)
  sheet.addEventListener('queue-sheet:open', () => {
    if (isChatVisible()) jumpToNewest()
  })

  const observer = new MutationObserver(records => {
    const list = messageList()
    const relevant = records.filter(
      record => record.target === chat || list?.contains(record.target),
    )
    let changed = false
    for (const record of relevant) {
      for (const node of record.addedNodes) {
        if (node instanceof HTMLElement) markMentions(node)
        for (const message of rowsIn(node)) {
          const fresh = message.hasAttribute(chatMarkup.liveAttr) || sentAt(message) > readUntil
          if (message.isConnected && fresh && !unread.has(message.id)) {
            unread.add(message.id)
            changed = true
          }
        }
      }
    }
    for (const id of unread) {
      if (!document.getElementById(id)) changed = unread.delete(id)
    }
    if (!changed) return
    if (mobile.matches && isUserReadingChat()) jumpToNewest()
    else readIfAtBottom()
  })
  markMentions(chat)
  observer.observe(chat, { childList: true, subtree: true })
  renderUnread()
})
