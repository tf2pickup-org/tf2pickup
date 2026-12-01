import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { FastifyInstance } from 'fastify'
import { WebSocket } from 'ws'
import type { AppWebSocket } from '../../websocket/types'
import type { SteamId64 } from '../../shared/types/steam-id-64'
import { GameState, type GameModel } from '../../database/models/game.model'
import { PlayerConnectionStatus, SlotStatus } from '../../database/models/game-slot.model'
import { GameEventType } from '../../database/models/game-event.model'

const findOne = vi.hoisted(() => vi.fn())
const logsLink = vi.hoisted(() =>
  vi.fn(
    (props: { game: { logsUrl?: string } }): string | Promise<string> =>
      `<div id="logs" data-url="${props.game.logsUrl ?? ''}"></div>`,
  ),
)
vi.mock('../../logger', () => ({ logger: { error: vi.fn() } }))
vi.mock('../../database/collections', () => ({ collections: { games: { findOne } } }))
vi.mock('../../otel', () => ({
  meter: {
    createCounter: () => ({ add: vi.fn() }),
    createHistogram: () => ({ record: vi.fn() }),
  },
}))
vi.mock('../../players/is-admin', () => ({
  isAdmin: (steamId?: string) => Promise.resolve(steamId === '76561198000000009'),
}))

// each view renders just an element named after the part it belongs to
vi.mock('../views/html/connect-info', () => ({
  ConnectInfo: () => '<div id="connect-info"></div>',
}))
vi.mock('../views/html/game-slot', () => ({
  GameSlot: (props: { slot: { id: string } }) => `<div id="slot-${props.slot.id}"></div>`,
}))
vi.mock('../views/html/game-state-indicator', () => ({
  GameStateIndicator: () => '<div id="state"></div>',
}))
vi.mock('../views/html/game-score', () => ({
  GameScore: (props: { team: string }) => `<div id="score-${props.team}"></div>`,
}))
vi.mock('../views/html/logs-link', () => ({ LogsLink: logsLink }))
vi.mock('../views/html/demo-link', () => ({ DemoLink: () => '<div id="demo"></div>' }))
// the event list is replaced for real; an appended event renders just its time
vi.mock('../views/html/game-event-list', async importOriginal => {
  const { GameEventList } = await importOriginal<typeof import('../views/html/game-event-list')>()
  return {
    GameEventList: {
      replace: GameEventList.replace,
      append: (props: { event: { at: Date } }) =>
        `<div id="event" data-at="${props.event.at.getTime()}"></div>`,
    },
  }
})
vi.mock('../views/html/admin-toolbox', () => ({
  AdminToolbox: {
    rconConnect: () => '<div id="admin-rcon-connect"></div>',
    gameControlButtons: () => '<div id="admin-game-control-buttons"></div>',
  },
}))

import { Gateway } from '../../websocket/gateway'
import { gamePage } from '.'

const alice = '76561198000000001' as SteamId64
const bob = '76561198000000002' as SteamId64
const admin = '76561198000000009' as SteamId64

function game(overrides: Partial<GameModel> = {}): GameModel {
  return {
    number: 10,
    state: GameState.started,
    events: [],
    slots: [
      {
        id: 'blu-soldier-0',
        player: alice,
        status: SlotStatus.active,
        connectionStatus: PlayerConnectionStatus.offline,
      },
      {
        id: 'red-soldier-0',
        player: bob,
        status: SlotStatus.active,
        connectionStatus: PlayerConnectionStatus.offline,
      },
    ],
    ...overrides,
  } as unknown as GameModel
}

function withSlot(base: GameModel, index: number, change: object): GameModel {
  return { ...base, slots: base.slots.map((s, i) => (i === index ? { ...s, ...change } : s)) }
}

let clients: Set<AppWebSocket>
let gateway: Gateway
let stored: GameModel

function connect(currentUrl: string, steamId?: SteamId64) {
  const socket = {
    readyState: WebSocket.OPEN,
    currentUrl,
    page: 1,
    send: vi.fn((_msg: string, cb?: (err?: Error) => void) => cb?.()),
    ...(steamId ? { player: { steamId } } : {}),
  } as unknown as AppWebSocket
  clients.add(socket)
  return socket
}

function messages(socket: AppWebSocket) {
  return vi.mocked(socket.send).mock.calls.map(([msg]) => String(msg))
}

// the element ids the socket received
async function received(socket: AppWebSocket) {
  await new Promise(resolve => setImmediate(resolve))
  return messages(socket).flatMap(msg => [...msg.matchAll(/id="([^"]+)"/g)].map(m => m[1]))
}

// the live elements of game 10's page, which has a slot on each team
const livePage = [
  'state',
  'score-blu',
  'score-red',
  'logs',
  'demo',
  'slot-blu-soldier-0',
  'slot-red-soldier-0',
  'connect-info',
  'game-10-event-list',
]
const adminToolbox = ['admin-rcon-connect', 'admin-game-control-buttons']

beforeEach(() => {
  clients = new Set()
  gateway = new Gateway({ websocketServer: { clients } } as unknown as FastifyInstance)
  stored = game({
    events: [
      { at: new Date(1), event: GameEventType.gameCreated },
      { at: new Date(2), event: GameEventType.gameStarted },
    ] as never,
  })
  findOne.mockReset()
  findOne.mockImplementation(({ number }: { number: number }) =>
    Promise.resolve(number === stored.number ? stored : null),
  )
})

describe('gamePageParts', () => {
  it('are each sent when a client opens the page and after a change touching them', async () => {
    const opening = connect('/games/10', admin)
    await gamePage.render(gateway, opening)
    expect((await received(opening)).sort()).toEqual([...livePage, ...adminToolbox].sort())

    const watching = connect('/games/10', admin)
    gamePage.sync(gateway, stored, {
      ...stored,
      state: GameState.ended,
      score: { blu: 1, red: 2 },
      logsUrl: 'https://logs.tf/1',
      demoUrl: 'https://demos.tf/1',
      events: [...stored.events, { at: new Date(2), event: GameEventType.gameEnded }] as never,
    })
    // the event list grows by the new event instead of being replaced
    expect((await received(watching)).sort()).toEqual(
      [...livePage.filter(id => id !== 'game-10-event-list'), 'event', ...adminToolbox].sort(),
    )
  })
})

describe('gamePage.render', () => {
  it('sends every part but the admin toolbox, tagged for the page', async () => {
    const socket = connect('/games/10')

    await gamePage.render(gateway, socket)

    expect(findOne).toHaveBeenCalledWith({ number: 10 })
    expect((await received(socket)).sort()).toEqual([...livePage].sort())
    expect(messages(socket).every(msg => msg.startsWith('<!--page:1-->'))).toBe(true)
  })

  it('replaces the whole event list, newest first', async () => {
    const socket = connect('/games/10')

    await gamePage.render(gateway, socket)

    await received(socket)
    const [eventList] = messages(socket).filter(msg => msg.includes('id="game-10-event-list"'))
    expect(eventList).toContain('hx-swap-oob="outerHTML"')
    expect(eventList!.indexOf('Game started')).toBeGreaterThan(-1)
    expect(eventList!.indexOf('Game started')).toBeLessThan(eventList!.indexOf('Game created'))
  })

  it('sends the admin toolbox to admins', async () => {
    const socket = connect('/games/10', admin)

    await gamePage.render(gateway, socket)

    expect(await received(socket)).toEqual(expect.arrayContaining(adminToolbox))
  })

  it('drops its parts once the client has moved on to another page', async () => {
    const socket = connect('/games/10')

    const rendering = gamePage.render(gateway, socket)
    socket.page = 2
    await rendering

    expect(await received(socket)).toEqual([])
  })

  it('does not overwrite a part synced while it renders', async () => {
    const socket = connect('/games/10')
    const { promise, resolve } = Promise.withResolvers<string>()
    logsLink.mockReturnValueOnce(promise)

    await gamePage.render(gateway, socket)
    gamePage.sync(gateway, stored, { ...stored, logsUrl: 'https://logs.tf/1' })
    await received(socket)
    resolve('<div id="logs" data-url="stale"></div>')

    await received(socket)
    expect(messages(socket).filter(msg => msg.includes('id="logs"'))).toEqual([
      '<!--page:1--><div id="logs" data-url="https://logs.tf/1"></div>',
    ])
  })

  it.each(['/', '/q/6v6', '/games', '/games/10/og-image.png'])('sends nothing on %s', async url => {
    const socket = connect(url)

    await gamePage.render(gateway, socket)

    expect(findOne).not.toHaveBeenCalled()
    expect(await received(socket)).toEqual([])
  })

  it('sends nothing for an unknown game', async () => {
    const socket = connect('/games/11')

    await gamePage.render(gateway, socket)

    expect(await received(socket)).toEqual([])
  })
})

describe('gamePage.sync', () => {
  it("re-renders everything that depends on the game's state", async () => {
    const viewer = connect('/games/10')
    const adminViewer = connect('/games/10', admin)
    const elsewhere = connect('/games/11')
    const before = game({ state: GameState.launching })

    gamePage.sync(gateway, before, { ...before, state: GameState.ended })

    const parts = ['state', 'slot-blu-soldier-0', 'slot-red-soldier-0', 'connect-info']
    expect((await received(viewer)).sort()).toEqual([...parts].sort())
    expect((await received(adminViewer)).sort()).toEqual([...parts, ...adminToolbox].sort())
    expect(await received(elsewhere)).toEqual([])
  })

  it('re-renders the whole slot and its connect info on a connection status change', async () => {
    const aliceViewer = connect('/games/10', alice)
    const bobViewer = connect('/games/10', bob)
    const before = game()

    gamePage.sync(
      gateway,
      before,
      withSlot(before, 0, { connectionStatus: PlayerConnectionStatus.connected }),
    )

    expect(await received(aliceViewer)).toEqual(['slot-blu-soldier-0', 'connect-info'])
    expect(await received(bobViewer)).toEqual(['slot-blu-soldier-0'])
  })

  it('re-renders the connect info for the player whose slot changed only', async () => {
    const aliceViewer = connect('/games/10', alice)
    const bobViewer = connect('/games/10', bob)
    const before = game()

    gamePage.sync(gateway, before, withSlot(before, 0, { voiceServerUrl: 'mumble://example' }))

    expect(await received(aliceViewer)).toEqual(['connect-info'])
    expect(await received(bobViewer)).toEqual([])
  })

  it("does not re-render the connect info when a slot's shouldJoinBy is unchanged", async () => {
    const viewer = connect('/games/10', alice)
    const shouldJoinBy = new Date()
    const before = withSlot(game(), 0, { shouldJoinBy })

    gamePage.sync(gateway, before, withSlot(before, 0, { shouldJoinBy: new Date(shouldJoinBy) }))

    expect(await received(viewer)).toEqual([])
  })

  it('re-renders a slot whose player was replaced, and both players connect info', async () => {
    const replacement = '76561198000000003' as SteamId64
    const aliceViewer = connect('/games/10', alice)
    const replacementViewer = connect('/games/10', replacement)
    const before = game()

    gamePage.sync(gateway, before, withSlot(before, 0, { player: replacement }))

    expect(await received(aliceViewer)).toEqual(['slot-blu-soldier-0', 'connect-info'])
    expect(await received(replacementViewer)).toEqual(['slot-blu-soldier-0', 'connect-info'])
  })

  it('appends new events in order', async () => {
    const viewer = connect('/games/10')
    const before = game({
      events: [{ at: new Date(1), event: GameEventType.gameCreated }] as never,
    })

    gamePage.sync(gateway, before, {
      ...before,
      events: [
        ...before.events,
        { at: new Date(2), event: GameEventType.gameStarted },
        { at: new Date(3), event: GameEventType.gameEnded },
      ] as never,
    })

    await received(viewer)
    expect(
      messages(viewer).flatMap(msg => [...msg.matchAll(/data-at="(\d+)"/g)].map(m => m[1])),
    ).toEqual(['2', '3'])
  })
})
