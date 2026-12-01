import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { omit } from 'es-toolkit'

// an in-memory game and match state behind mocked collections, with the game
// lifecycle and update applying their writes to the game like the real ones
const { store } = vi.hoisted(() => ({
  store: {
    game: {} as Record<string, unknown> & { score?: Record<string, number>; events: unknown[] },
    state: new Map<number, Record<string, unknown>>(),
    log: [] as string[],
    lookupDelay: [] as number[],
    updateDelay: 0,
  },
}))

const roundTrip = (ms = 0) => new Promise(resolve => setTimeout(resolve, ms))

vi.mock('../database/collections', () => ({
  collections: {
    games: {
      findOne: vi.fn(async (filter: { logSecret: string }) => {
        await roundTrip(store.lookupDelay.shift())
        return filter.logSecret === store.game['logSecret'] ? structuredClone(store.game) : null
      }),
    },
    gamesRoundProgress: {
      findOne: vi.fn(async ({ gameNumber }: { gameNumber: number }) => {
        await roundTrip()
        const doc = store.state.get(gameNumber)
        return doc ? structuredClone(doc) : null
      }),
      replaceOne: vi.fn(async ({ gameNumber }: { gameNumber: number }, doc: object) => {
        await roundTrip()
        store.state.set(gameNumber, structuredClone({ _id: 'id', ...doc }))
      }),
      deleteOne: vi.fn(async ({ gameNumber }: { gameNumber: number }) => {
        await roundTrip()
        store.state.delete(gameNumber)
      }),
    },
  },
}))

vi.mock('../events', () => ({ events: { emit: vi.fn() } }))
vi.mock('../logger', () => ({ logger: { info: vi.fn(), error: vi.fn() } }))

vi.mock('./update', () => ({
  update: vi.fn(
    async (_: number, update: { $set?: Record<string, unknown>; $push?: { events: unknown } }) => {
      await roundTrip(store.updateDelay)
      for (const [key, value] of Object.entries(update.$set ?? {})) {
        if (key.startsWith('score.')) {
          store.game.score = { ...store.game.score, [key.slice('score.'.length)]: value as number }
        } else {
          store.game[key] = value
        }
      }
      if (update.$push) {
        store.game.events.push(update.$push.events)
        store.log.push((update.$push.events as { event: string }).event)
      }
    },
  ),
}))

vi.mock('./lifecycle', () => {
  const transition = (name: string, from: string, set: Record<string, unknown>) => async () => {
    await roundTrip()
    if (store.game['state'] !== from) {
      return
    }
    Object.assign(store.game, set)
    store.game.events.push({ event: name })
    store.log.push(name)
  }
  return {
    gameLifecycle: {
      start: vi.fn(
        transition('game started', 'launching', { state: 'started', score: { blu: 0, red: 0 } }),
      ),
      restart: vi.fn(transition('game restarted', 'started', { score: { blu: 0, red: 0 } })),
      end: vi.fn(transition('game ended', 'started', { state: 'ended' })),
      setConnection: vi.fn(),
    },
  }
})

import { events } from '../events'
import { collections } from '../database/collections'
import { gameLifecycle } from './lifecycle'
import { trackMatch } from './track-match'

const logSecret = '12345'
const gameNumber = 7615

const at = (time: string, line: string) => `07/13/2026 - ${time}: ${line}`
const roundStart = (time: string) => at(time, 'World triggered "Round_Start"')
const roundWon = (time: string) => [
  at(time, 'World triggered "Round_Win" (winner "Red")'),
  at(time, 'World triggered "Round_Length" (seconds "300.00")'),
  at(time, 'Team "Red" current score "1" with "6" players'),
  at(time, 'Team "Blue" current score "0" with "6" players'),
]

// the event emitter doesn't await its listeners, so lines are tracked concurrently
const feed = async (lines: string[]) => {
  await Promise.all(lines.map(line => trackMatch(logSecret, line)))
}

describe('trackMatch', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-12-01T12:00:00Z'))
    store.game = { number: gameNumber, logSecret, state: 'launching', events: [] }
    store.state.clear()
    store.log = []
    store.lookupDelay = []
    store.updateDelay = 0
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('applies lines in log order even when lookups resolve out of order', async () => {
    store.lookupDelay = [10, 0]
    await feed([roundStart('17:30:00'), at('17:30:05', 'World triggered "Game_Over" reason "x"')])
    expect(store.log).toEqual(['game started', 'game ended'])
  })

  it('does not let a round end queued before a restart bring back the old score (LB2)', async () => {
    store.updateDelay = 20
    await feed([
      roundStart('17:30:00'),
      ...roundWon('17:35:00'),
      roundStart('17:35:10'),
      roundStart('17:35:10'),
    ])
    expect(store.log).toEqual(['game started', 'round ended', 'game restarted'])
    expect(store.game.score).toEqual({ blu: 0, red: 0 })
  })

  it('detects a tournament restart after an app restart mid-match (LB3)', async () => {
    await feed([roundStart('17:30:00')])

    vi.resetModules()
    const { trackMatch: trackMatchAfterRestart } = await import('./track-match')
    for (const line of [roundStart('17:39:30'), roundStart('17:39:30')]) {
      await trackMatchAfterRestart(logSecret, line)
    }

    expect(gameLifecycle.restart).toHaveBeenCalledWith(gameNumber)
  })

  it('persists the match state with an expiry and removes it when the match ends', async () => {
    await feed([roundStart('17:30:00')])
    expect(store.state.get(gameNumber)).toMatchObject({
      gameNumber,
      seenRoundStart: true,
      expiresAt: new Date('2026-12-02T12:00:00Z'),
    })

    await feed([at('17:40:00', 'World triggered "Game_Over" reason "x"')])
    expect(store.state.has(gameNumber)).toBe(false)
  })

  it('does not write the match state when a line leaves it unchanged', async () => {
    await feed([at('17:30:00', '[demos.tf]: STV available at: https://demos.tf/1')])
    expect(store.game['demoUrl']).toBe('https://demos.tf/1')
    expect(collections.gamesRoundProgress.replaceOne).not.toHaveBeenCalled()
  })

  it('ignores lines that are not match events without looking the game up', async () => {
    await expect(trackMatch(logSecret, at('17:30:00', 'rcon from "1.2.3.4"'))).resolves.toBe(
      undefined,
    )
    expect(collections.games.findOne).not.toHaveBeenCalled()
  })

  it('ignores lines of an unknown game', async () => {
    await expect(trackMatch('unknown', roundStart('17:30:00'))).resolves.toBe(undefined)
    expect(gameLifecycle.start).not.toHaveBeenCalled()
  })

  it('ignores lines with a malformed steam id', async () => {
    await feed([at('17:30:00', '"player<3><[U:1:abc]><Red>" joined team "Blue"')])
    expect(gameLifecycle.setConnection).not.toHaveBeenCalled()
  })

  it.each([
    [
      '"player<3><[U:1:12345]><>" connected, address "1.2.3.4:27005"',
      'match/player:connected',
      { gameNumber, steamId: '76561197960278073', ipAddress: '1.2.3.4' },
    ],
    [
      '"player<3><[U:1:12345]><Red>" say "hi"',
      'match/player:said',
      { gameNumber, steamId: '76561197960278073', message: 'hi' },
    ],
  ])('emits an event for %s', async (line, event, params) => {
    await feed([at('17:30:00', line)])
    expect(events.emit).toHaveBeenCalledWith(event, params)
  })

  it('replays the recorded game logs', async () => {
    const fixtures = join(import.meta.dirname, '../../tests/fixtures/logs')
    const results: Record<string, unknown> = {}
    for (const file of (await readdir(fixtures)).sort()) {
      store.game = { number: gameNumber, logSecret, state: 'launching', events: [] }
      store.state.clear()
      const lines = (await readFile(join(fixtures, file), 'utf-8')).split('\n').filter(Boolean)
      for (const line of lines) {
        await trackMatch(logSecret, line.replace(/^L /, '').trimEnd())
      }
      results[file] = {
        state: store.game['state'],
        score: store.game.score,
        logsUrl: store.game['logsUrl'],
        events: store.game.events.map(event => omit(event as Record<string, unknown>, ['at'])),
      }
      expect(store.state.has(gameNumber)).toBe(false)
    }
    expect(results).toMatchSnapshot()
  })
})
