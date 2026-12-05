import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('fastify-plugin', () => ({
  default: <T>(fn: T): T => fn,
}))

vi.mock('../../events', () => ({
  events: { on: vi.fn(), emit: vi.fn() },
}))

vi.mock('../../utils/safe', () => ({
  safe: <T>(fn: T): T => fn,
}))

const mockUpdateOne = vi.hoisted(() => vi.fn())
vi.mock('../../database/collections', () => ({
  collections: { players: { updateOne: mockUpdateOne } },
}))

import { events } from '../../events'
import plugin from './record-game-activity'
import type { GameModel, GameNumber } from '../../database/models/game.model'
import type { SteamId64 } from '../../shared/types/steam-id-64'

const player1 = '76561198000000001' as SteamId64
const player2 = '76561198000000002' as SteamId64
const replacement = '76561198000000003' as SteamId64

// a local midnight fixture, since the day key is the instance's local calendar day
const launchDay = new Date(2026, 2, 5)

function game(overrides: Partial<GameModel> = {}): GameModel {
  return {
    number: 7 as GameNumber,
    events: [{ at: launchDay, event: 'created' }],
    slots: [
      { id: 'red-scout-1', player: player1 },
      { id: 'blu-scout-1', player: player2 },
    ],
    ...overrides,
  } as unknown as GameModel
}

function handler(event: 'game:created' | 'game:playerReplaced') {
  const call = vi
    .mocked(events.on)
    .mock.calls.find(([name]: [string, ...unknown[]]) => name === event)
  return call![1] as (params: never) => Promise<void>
}

describe('record game activity', () => {
  beforeEach(async () => {
    vi.resetAllMocks()
    await (plugin as unknown as () => Promise<void>)()
  })

  it('counts the launch for every player the game was created with', async () => {
    await handler('game:created')({ game: game() } as never)

    expect(mockUpdateOne).toHaveBeenCalledWith(
      { steamId: player1 },
      { $inc: { 'stats.activity.2026-03-05': 1 } },
      { upsert: false },
    )
    expect(mockUpdateOne).toHaveBeenCalledWith(
      { steamId: player2 },
      { $inc: { 'stats.activity.2026-03-05': 1 } },
      { upsert: false },
    )
  })

  function replaced(replacee: SteamId64, replacement: SteamId64) {
    return { at: launchDay, event: 'player replaced', replacee, replacement, gameClass: 'scout' }
  }

  // a game as it is created, then changed the way src/games/lifecycle/replace.ts changes it
  async function launch(slots = game().slots) {
    const match = game({ slots: slots.map(slot => ({ ...slot })) })
    await handler('game:created')({ game: match } as never)
    return match
  }

  // emits game:playerReplaced the way the game lifecycle does: the game is the updated one, with
  // the replacement already in the slot they took and the replacement already recorded
  async function replace(match: GameModel, replacee: SteamId64, by: SteamId64) {
    const slot = match.slots.find(s => s.player === replacee)!
    slot.player = by
    match.events.push(replaced(replacee, by) as never)
    await handler('game:playerReplaced')({
      game: structuredClone(match),
      replacee,
      replacement: by,
      slotId: slot.id,
    } as never)
  }

  function launchesOf(steamId: SteamId64) {
    return mockUpdateOne.mock.calls.filter(([filter]) => filter.steamId === steamId).length
  }

  it('counts the launch for a first-time substitute taking a slot', async () => {
    const match = await launch()
    vi.mocked(mockUpdateOne).mockClear()
    await replace(match, player2, replacement)

    expect(mockUpdateOne).toHaveBeenCalledTimes(1)
    expect(mockUpdateOne).toHaveBeenCalledWith(
      { steamId: replacement },
      { $inc: { 'stats.activity.2026-03-05': 1 } },
      { upsert: false },
    )
  })

  it('does not count a second launch when a player takes their own slot back', async () => {
    const match = await launch()
    await replace(match, player2, player2)

    expect(launchesOf(player2)).toBe(1)
  })

  it('counts a player who was replaced and came back once', async () => {
    const match = await launch()
    await replace(match, player1, replacement)
    await replace(match, replacement, player1)

    expect(launchesOf(player1)).toBe(1)
    expect(launchesOf(replacement)).toBe(1)
  })

  it('counts a substitute who was replaced and substituted into another slot once', async () => {
    const match = await launch()
    await replace(match, player1, replacement)
    await replace(match, replacement, player1)
    await replace(match, player2, replacement)

    expect(launchesOf(replacement)).toBe(1)
    expect(launchesOf(player1)).toBe(1)
    expect(launchesOf(player2)).toBe(1)
  })

  it('counts a player occupying two slots of the created game once', async () => {
    await launch([
      { id: 'red-scout-1', player: player1 },
      { id: 'blu-scout-1', player: player1 },
    ] as GameModel['slots'])

    expect(launchesOf(player1)).toBe(1)
  })

  it('counts a player who already holds a slot and substitutes into another once', async () => {
    const match = await launch()
    // player2 leaves; player1, still playing red scout, takes the open blu scout slot too
    await replace(match, player2, player1)

    expect(launchesOf(player1)).toBe(1)
  })
})
