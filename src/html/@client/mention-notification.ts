import { playSound, stopSound } from './play-sound'
import { onLoadWithAttr } from './on-load-with-attr'

const mentionPrefix = '★ '
const mentionSoundId = 'sound-mention'

// Only one tab plays the mention sound, and every tab shows the star — so reading the
// chat in one tab has to clear the others too. It matters most for the sound: that
// clip is ~6s, where the rest are ~1.5s.
const channel = 'BroadcastChannel' in globalThis ? new BroadcastChannel('tf2pickup-mention') : null

const mobile = matchMedia('(width < 64rem)')
const chatStates = new WeakMap<HTMLElement, { isAtBottom(): boolean }>()
let hasMention = false

function currentChatState() {
  const chat = document.getElementById('chat')
  return chat ? chatStates.get(chat) : undefined
}

function chatTabButton(): Element | null {
  return document.querySelector('[data-tabs-select="tab-chat"]')
}

function isChatVisible(): boolean {
  const active = chatTabButton()?.classList.contains('active') ?? false
  return active && (!mobile.matches || Boolean(document.querySelector('#queue-sheet[data-open]')))
}

function isUserReadingChat(): boolean {
  return (
    document.visibilityState === 'visible' &&
    isChatVisible() &&
    (!mobile.matches || (currentChatState()?.isAtBottom() ?? true))
  )
}

function applyMentionTitle() {
  if (!document.title.startsWith(mentionPrefix)) {
    document.title = mentionPrefix + document.title
  }
}

function clearMentionTitle() {
  if (document.title.startsWith(mentionPrefix)) {
    document.title = document.title.slice(mentionPrefix.length)
  }
}

function setMention(event: CustomEvent<{ volume: number }>) {
  if (isUserReadingChat()) {
    return
  }

  hasMention = true
  playSound(document.getElementById(mentionSoundId), event.detail.volume)

  chatTabButton()?.classList.add('has-mention')
  applyMentionTitle()
}

function clearMention() {
  hasMention = false
  stopSound(document.getElementById(mentionSoundId))
  chatTabButton()?.classList.remove('has-mention')
  clearMentionTitle()
}

function maybeClear() {
  if (hasMention && isUserReadingChat()) {
    clearMention()
    channel?.postMessage('cleared')
  }
}

// BroadcastChannel does not echo to the sender, so this cannot loop back.
channel?.addEventListener('message', clearMention)

// Re-apply prefix if SetTitle overwrites document.title while mentioned
const titleObserver = new MutationObserver(() => {
  if (hasMention) {
    applyMentionTitle()
  }
})

const titleEl = document.querySelector('title')
if (titleEl) {
  titleObserver.observe(titleEl, { childList: true, characterData: true, subtree: true })
}

document.addEventListener('chat:mentioned', (event: Event) => {
  setMention(event as CustomEvent<{ volume: number }>)
})
document.addEventListener('visibilitychange', () => {
  maybeClear()
  document.getElementById('queue-sheet')?.dispatchEvent(new Event('queue-sheet:change'))
})

// Also clear when user explicitly clicks the chat tab
document.addEventListener('click', event => {
  const target = event.target as Element | null
  if (target?.closest('[data-tabs-select="tab-chat"]')) {
    maybeClear()
  }
})

onLoadWithAttr('data-queue-chat', chat => {
  if (chatStates.has(chat)) return
  const sheet = chat.closest<HTMLElement>('#queue-sheet')
  const count = sheet?.querySelector<HTMLElement>('[data-chat-unread-count]')
  const pill = chat.querySelector<HTMLButtonElement>('[data-chat-new-messages]')
  const opener = document.querySelector<HTMLButtonElement>('[data-queue-sheet-open="chat"]')
  const badge = opener?.querySelector<HTMLElement>('[data-chat-badge]')
  const messageList = () => chat.querySelector<HTMLElement>('#chat-message-list')
  if (!sheet || !count || !pill || !opener || !badge) return

  const viewer = sheet.dataset['viewer']
  const unread = new Set<string>()
  const messages = () => Array.from(chat.querySelectorAll<HTMLElement>('.chat-message'))
  const sentAt = (message: HTMLElement) => Number(message.dataset['at'])
  const seen = new Set(messages().map(message => message.id))
  const loadedUntil = Math.max(0, ...messages().map(sentAt))
  const isAtBottom = () => (messageList()?.scrollTop ?? 0) >= -8

  const renderUnread = () => {
    const visible = isChatVisible()
    count.hidden = unread.size === 0
    count.textContent = String(unread.size)
    pill.hidden = unread.size === 0 || !visible || isAtBottom()
    pill.textContent = `${unread.size} new ${unread.size === 1 ? 'message' : 'messages'} ↓`

    const mentioned =
      viewer !== undefined &&
      [...unread].some(id =>
        document.getElementById(id)?.querySelector(`a.mention[href="/players/${viewer}"]`),
      )
    badge.hidden = unread.size === 0
    badge.toggleAttribute('data-mention', mentioned)
    badge.textContent = mentioned ? '@' : ''
    opener.ariaLabel = mentioned
      ? 'Open chat, new mention'
      : unread.size
        ? 'Open chat, unread messages'
        : 'Open chat'
  }

  function readIfAtBottom() {
    if (isUserReadingChat()) {
      unread.clear()
      maybeClear()
    }
    renderUnread()
  }

  function jumpToNewest() {
    const list = messageList()
    if (list) list.scrollTop = 0 // The chat list is column-reverse.
    readIfAtBottom()
  }

  chatStates.set(chat, { isAtBottom })
  pill.addEventListener('click', jumpToNewest)
  chat.addEventListener('scroll', readIfAtBottom, true)
  sheet.addEventListener('queue-sheet:change', readIfAtBottom)
  sheet.addEventListener('queue-sheet:open', () => {
    if (isChatVisible()) jumpToNewest()
  })

  const observer = new MutationObserver(records => {
    const list = messageList()
    if (!records.some(record => record.target === chat || list?.contains(record.target))) return
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (viewer && node instanceof HTMLElement) {
          node.querySelectorAll(`a.mention[href="/players/${viewer}"]`).forEach(mention => {
            mention.classList.add('mention-me')
          })
        }
      }
    }

    const present = messages()
    const added = present
      .filter(message => !seen.has(message.id) && sentAt(message) > loadedUntil)
      .map(message => message.id)
    present.forEach(message => seen.add(message.id))
    const presentIds = new Set(present.map(message => message.id))
    const before = unread.size
    unread.forEach(id => {
      if (!presentIds.has(id)) unread.delete(id)
    })

    if (added.length && mobile.matches) {
      if (isUserReadingChat()) jumpToNewest()
      else added.forEach(id => unread.add(id))
    }
    if (added.length || unread.size !== before) renderUnread()
  })
  if (viewer) {
    chat.querySelectorAll(`a.mention[href="/players/${viewer}"]`).forEach(mention => {
      mention.classList.add('mention-me')
    })
  }
  observer.observe(chat, { childList: true, subtree: true })
  renderUnread()
})
