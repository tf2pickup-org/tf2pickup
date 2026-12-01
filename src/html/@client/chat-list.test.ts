// @vitest-environment jsdom
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { ObjectId } from 'mongodb'
import type { SteamId64 } from '../../shared/types/steam-id-64'

const htmx = vi.hoisted(() => ({ onLoad: vi.fn() }))
vi.mock('./htmx', () => ({ default: htmx }))
vi.mock('./mobile', () => ({ mobile: { matches: false, addEventListener: vi.fn() } }))
vi.mock('../../chat', () => ({ chat: { getSnapshot: vi.fn() } }))
vi.mock('../../players', () => ({
  players: { bySteamId: vi.fn(), restrictions: { active: () => [] } },
}))
vi.mock('../../queues/views/html/online-player-list', () => ({ OnlinePlayerList: () => '' }))
vi.mock('../../queues/views/html/online-player-count', () => ({ OnlinePlayerCount: () => '' }))

import { chat } from '../../chat'
import { formatBody } from '../../chat/format-body'
import { ChatMessages } from '../../queues/views/html/chat'
import { chatMarkup } from '../../queues/views/html/chat-markup'
import { Sidebar } from '../../queues/views/html/sidebar'

const viewer = '76561198000000001'
const author = { steamId: '76561198000000000' as SteamId64, name: 'Birch', admin: false }

function message(at: Date, body = 'hi') {
  return { _id: new ObjectId(), at, author, body, mentions: [], originalBody: body }
}

type Message = ReturnType<typeof message>

let onLoad: ((element: Element) => void)[] = []

function load(element: Element) {
  onLoad.forEach(callback => {
    callback(element)
  })
}

async function render(history: Message[]) {
  vi.mocked(chat.getSnapshot).mockResolvedValue(history)
  const user = { player: { steamId: viewer, roles: [] } } as never
  document.body.innerHTML = `
    <button ${chatMarkup.openerAttr}="${chatMarkup.chatOpener}">
      <span ${chatMarkup.badgeAttr} hidden></span>
    </button>
    ${await Sidebar({ user, onlineCount: 0 })}`
  load(document.body)
}

// What htmx does with an hx-swap-oob="afterbegin" fragment: prepend its children to the
// target, then run the onLoad callbacks on each of them.
async function deliver(live: Message) {
  const template = document.createElement('template')
  template.innerHTML = await ChatMessages.append({ message: live })
  const nodes = [...template.content.firstElementChild!.children]
  document.getElementById(chatMarkup.messageListId)!.prepend(...nodes)
  nodes.forEach(load)
  await new Promise(resolve => setTimeout(resolve))
}

const dayIds = () => [...document.querySelectorAll(`.${chatMarkup.dayClass}`)].map(day => day.id)
const messageIds = () =>
  [...document.querySelectorAll(`.${chatMarkup.messageClass}`)].map(row => row.id)
const unreadCount = () => document.querySelector<HTMLElement>(`[${chatMarkup.unreadCountAttr}]`)!

function permutations<T>(items: T[]): T[][] {
  if (items.length <= 1) return [items]
  return items.flatMap((item, i) =>
    permutations([...items.slice(0, i), ...items.slice(i + 1)]).map(rest => [item, ...rest]),
  )
}

const rowId = (m: Message) => `${chatMarkup.messageIdPrefix}${m._id.toString()}`

beforeAll(async () => {
  await import('./chat-list')
  onLoad = htmx.onLoad.mock.calls.map(([callback]) => callback as (element: Element) => void)
})

beforeEach(() => {
  document.body.innerHTML = ''
})

describe('chat-list', () => {
  const history = message(new Date(2026, 10, 28, 12, 0))
  const live = [
    message(new Date(2026, 10, 28, 23, 58)),
    message(new Date(2026, 10, 28, 23, 59)),
    message(new Date(2026, 10, 29, 0, 1)),
    message(new Date(2026, 10, 29, 0, 2)),
  ]

  it.each(permutations(live).map(order => [order.map(m => live.indexOf(m)).join(''), order]))(
    'orders messages delivered across midnight as %s newest-first and counts them unread',
    async (_, order) => {
      await render([history])
      for (const m of order) await deliver(m)

      expect(dayIds()).toEqual([
        `${chatMarkup.dayIdPrefix}2026-11-29`,
        `${chatMarkup.dayIdPrefix}2026-11-28`,
      ])
      expect(messageIds()).toEqual([...live].reverse().concat(history).map(rowId))
      expect(unreadCount().hidden).toBe(false)
      expect(unreadCount().textContent).toBe('4')
      const list = document.getElementById(chatMarkup.messageListId)!
      expect(list.lastElementChild!.id).toBe('')
    },
  )

  it('does not count history or a redelivered message as unread', async () => {
    await render([history])
    expect(unreadCount().hidden).toBe(true)

    await deliver(live[0]!)
    await deliver(live[0]!)
    expect(messageIds()).toEqual([rowId(live[0]!), rowId(history)])
    expect(unreadCount().textContent).toBe('1')
  })

  it("marks the viewer's mentions in stored history", async () => {
    await render([
      message(
        new Date(2026, 10, 28, 23, 0),
        `hey <a href="/players/${viewer}" class="mention">@me</a>`,
      ),
    ])

    expect(document.querySelector('a.mention')!.classList).toContain(chatMarkup.mentionMeClass)
  })

  it("marks the viewer's mentions and flags the chat badge", async () => {
    await render([])
    const mention = message(
      new Date(2026, 10, 29, 0, 3),
      formatBody(`hey @<${viewer}>`, new Map([[viewer as SteamId64, 'me']])),
    )
    await deliver(mention)

    expect(document.querySelector('a.mention')!.classList).toContain(chatMarkup.mentionMeClass)
    const badge = document.querySelector(`[${chatMarkup.badgeAttr}]`)!
    expect(badge.hasAttribute(chatMarkup.badgeMentionAttr)).toBe(true)
    expect(document.querySelector(`[${chatMarkup.openerAttr}]`)!.ariaLabel).toBe(
      'Open chat, new mention',
    )
  })
})
