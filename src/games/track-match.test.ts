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
const { countEvent } = vi.hoisted(() => ({ countEvent: vi.fn() }))
vi.mock('../otel', () => ({ meter: { createCounter: () => ({ add: countEvent }) } }))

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
vi.mock('../logs-tf/schedule-upload-logs', () => ({
  scheduleUploadLogs: vi.fn(() => Promise.resolve()),
}))
vi.mock('./game-log-sink', () => ({
  gameLogSink: {
    push: vi.fn(({ payload }: { payload: string }) => store.log.push(`raw: ${payload}`)),
    clear: vi.fn(() => store.log.push('raw cleared')),
  },
}))
vi.mock('../logger', () => ({ logger: { info: vi.fn(), error: vi.fn() } }))
vi.mock('../utils/log-error', () => ({ logError: vi.fn() }))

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
    store.log.push(name)
    return store.game
  }
  return {
    gameLifecycle: {
      start: vi.fn(
        transition('start', 'launching', { state: 'started', score: { blu: 0, red: 0 } }),
      ),
      restart: vi.fn(transition('restart', 'started', { score: { blu: 0, red: 0 } })),
      end: vi.fn(transition('end', 'started', { state: 'ended' })),
      setConnection: vi.fn(),
    },
  }
})

import { events } from '../events'
import { collections } from '../database/collections'
import { scheduleUploadLogs } from '../logs-tf/schedule-upload-logs'
import { logError } from '../utils/log-error'
import { gameLifecycle } from './lifecycle'
import { trackMatch } from './track-match'

const logSecret = '12345'
const gameNumber = 7615

const at = (time: string, line: string) => `07/13/2026 - ${time}: ${line}`
const roundStart = (time: string) => at(time, 'World triggered "Round_Start"')
const gameOver = (time: string) => at(time, 'World triggered "Game_Over" reason "x"')
const matchLog = () => store.log.filter(entry => !entry.startsWith('raw'))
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
    await feed([roundStart('17:30:00'), gameOver('17:30:05')])
    expect(matchLog()).toEqual(['start', 'end'])
  })

  it('does not let a round end queued before a restart bring back the old score (LB2)', async () => {
    store.updateDelay = 20
    await feed([
      roundStart('17:30:00'),
      ...roundWon('17:35:00'),
      roundStart('17:35:10'),
      roundStart('17:35:10'),
    ])
    expect(matchLog()).toEqual(['start', 'round ended', 'restart'])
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

  it('persists the match state without an expiry', async () => {
    await feed([roundStart('17:30:00')])
    expect(store.state.get(gameNumber)).not.toHaveProperty('expiresAt')
    expect(store.state.get(gameNumber)).toMatchObject({ gameNumber, seenRoundStart: true })
  })

  it('ignores round lines of a game that is no longer running', async () => {
    store.game['state'] = 'ended'
    await feed([roundStart('17:30:00'), ...roundWon('17:35:00')])
    expect(store.log).toEqual([
      `raw: ${roundStart('17:30:00')}`,
      ...roundWon('17:35:00').map(line => `raw: ${line}`),
    ])
    expect(store.state.has(gameNumber)).toBe(false)
  })

  it.each([
    gameOver('17:40:00'),
    at('17:40:00', '"player<3><[U:1:12345]><>" connected, address "1.2.3.4:27005"'),
    at('17:40:00', '"player<3><[U:1:12345]><Red>" say "hi"'),
  ])('ignores %s admitted just before the game was moved to another server', async line => {
    await feed([roundStart('17:30:00')])
    vi.mocked(collections.games.findOne).mockImplementationOnce(async () => {
      const game = structuredClone(store.game)
      store.game['logSecret'] = 'new server'
      return game as never
    })

    await expect(trackMatch(logSecret, line)).resolves.toBe(undefined)
    expect(gameLifecycle.end).not.toHaveBeenCalled()
    expect(gameLifecycle.setConnection).not.toHaveBeenCalled()
    expect(scheduleUploadLogs).not.toHaveBeenCalled()
    expect(events.emit).not.toHaveBeenCalled()
  })

  it('ends the game on Game_Over even if scheduling the logs.tf upload fails', async () => {
    const error = new Error('db down')
    vi.mocked(scheduleUploadLogs).mockRejectedValueOnce(error)
    await feed([roundStart('17:30:00'), gameOver('17:40:00')])
    expect(store.game['state']).toBe('ended')
    expect(logError).toHaveBeenCalledWith(error)
  })

  it('ends the game on Game_Over while the logs.tf upload is still being scheduled', async () => {
    let scheduled!: () => void
    vi.mocked(scheduleUploadLogs).mockReturnValueOnce(
      new Promise<void>(resolve => (scheduled = resolve)),
    )
    await feed([roundStart('17:30:00')])
    await feed([
      gameOver('17:40:00'),
      at('17:40:00', 'Team "Red" final score "1" with "6" players'),
      at('17:40:00', 'Team "Blue" final score "0" with "6" players'),
    ])
    expect(store.game['state']).toBe('ended')
    expect(store.game.score).toEqual({ blu: 0, red: 1 })
    scheduled()
  })

  it('counts an accepted line even if applying it fails', async () => {
    vi.mocked(gameLifecycle.start).mockRejectedValueOnce(new Error('write failed'))
    await expect(trackMatch(logSecret, roundStart('17:30:00'))).rejects.toThrow('write failed')
    expect(countEvent).toHaveBeenCalledWith(1, {
      'tf2pickup.games.event.handled': true,
      'tf2pickup.game.number': gameNumber,
    })
  })

  it('counts a line of an unknown game as not handled', async () => {
    await trackMatch('unknown', roundStart('17:30:00'))
    expect(countEvent).toHaveBeenCalledWith(1, { 'tf2pickup.games.event.handled': false })
  })

  it('logs each raw line once the lines before it were applied', async () => {
    store.updateDelay = 20
    const kill = at(
      '17:35:11',
      '"a<3><[U:1:1]><Red>" killed "b<4><[U:1:2]><Blue>" with "scattergun"',
    )
    await feed([
      roundStart('17:30:00'),
      ...roundWon('17:35:00'),
      roundStart('17:35:10'),
      roundStart('17:35:10'),
      kill,
    ])
    expect(store.log).toEqual([
      'start',
      `raw: ${roundStart('17:30:00')}`,
      ...roundWon('17:35:00')
        .slice(0, 3)
        .map(line => `raw: ${line}`),
      'round ended',
      `raw: ${roundWon('17:35:00')[3]}`,
      `raw: ${roundStart('17:35:10')}`,
      'restart',
      'raw cleared',
      `raw: ${roundStart('17:35:10')}`,
      `raw: ${kill}`,
    ])
  })

  it.each([
    ['was never started', 'launching'],
    ['was already interrupted', 'interrupted'],
  ])('schedules the logs.tf upload on Game_Over even if the game %s', async (_, state) => {
    store.game['state'] = state
    await feed([gameOver('17:40:00')])
    expect(store.game['state']).toBe(state)
    expect(scheduleUploadLogs).toHaveBeenCalledWith(gameNumber)
  })

  it('leaves the match state for the game end cleanup when Game_Over does not end the game', async () => {
    await feed([roundStart('17:30:00')])
    store.game['state'] = 'launching'
    await feed([gameOver('17:40:00')])
    expect(store.state.has(gameNumber)).toBe(true)
  })

  it('reports a connected player even if recording the connection fails', async () => {
    vi.mocked(gameLifecycle.setConnection).mockRejectedValueOnce(new Error('write failed'))
    await expect(
      trackMatch(
        logSecret,
        at('17:30:00', '"player<3><[U:1:12345]><>" connected, address "1.2.3.4:27005"'),
      ),
    ).rejects.toThrow('write failed')
    expect(events.emit).toHaveBeenCalledWith('match/player:connected', {
      gameNumber,
      steamId: '76561197960278073',
      ipAddress: '1.2.3.4',
    })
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
      store.log = []
      const lines = (await readFile(join(fixtures, file), 'utf-8')).split('\n').filter(Boolean)
      for (const line of lines) {
        await trackMatch(logSecret, line.replace(/^L /, '').trimEnd())
      }
      results[file] = {
        lifecycle: matchLog().filter(entry => ['start', 'restart', 'end'].includes(entry)),
        score: store.game.score,
        logsUrl: store.game['logsUrl'],
        events: store.game.events.map(event => omit(event as Record<string, unknown>, ['at'])),
      }
    }
    // a capture logged after a round's score lines (e.g. the trailing one in
    // pl_upward) is dropped by pre-existing round assembly; not an endorsement
    expect(results).toMatchSnapshot()
  })

  it('records only the captures of the round that was won, not of stalemated rounds before it', async () => {
    const fixture = join(import.meta.dirname, '../../tests/fixtures/logs/cp_snakewater_4056794.log')
    const lines = (await readFile(fixture, 'utf-8')).split('\n').filter(Boolean)
    for (const line of lines) {
      await trackMatch(logSecret, line.replace(/^L /, '').trimEnd())
    }
    // the round won at 17:00:23 follows the stalemates at 16:46:17 and 16:53:19
    expect(store.game.events).toContainEqual(
      expect.objectContaining({
        event: 'round ended',
        lengthMs: 407400,
        captures: { blu: [2, 3, 1, 2, 3, 4], red: [2, 3, 2, 1] },
      }),
    )
  })
})
