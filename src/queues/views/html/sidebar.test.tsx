import { describe, expect, it, vi } from 'vitest'
import { parse } from 'node-html-parser'

vi.mock('./chat', () => ({ Chat: () => '<a href="/players/1">chat author</a>' }))
vi.mock('./online-player-list', () => ({ OnlinePlayerList: () => '<a href="/players/1">p</a>' }))
vi.mock('./online-player-count', () => ({ OnlinePlayerCount: () => '' }))

import { Sidebar } from './sidebar'

describe('Sidebar', () => {
  it('starts with a link that lets keyboard users skip the chat and the player list', async () => {
    const root = parse(await Sidebar({ onlineCount: 0 }))
    const first = root.querySelector('a, button')!
    expect(first.getAttribute('href')).toBe('#queue-toolbar')
  })
})
