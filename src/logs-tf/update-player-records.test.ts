import { beforeEach, describe, expect, it, vi } from 'vitest'
import { GameState, type GameNumber } from '../database/models/game.model'
import type { LogsTfLogData } from '../database/models/logs-tf-log.model'
import type { PlayerModel } from '../database/models/player.model'
import { Gamemode } from '../shared/types/gamemode'
import { deletedUserSteamId, type SteamId64 } from '../shared/types/steam-id-64'
import { events } from '../events'
import plugin from './plugins'
import { updatePlayerRecords } from './update-player-records'

const mockFindOne = vi.hoisted(() => vi.fn())
const mockFindLog = vi.hoisted(() => vi.fn())
vi.mock('../database/collections', () => ({
  collections: { games: { findOne: mockFindOne }, logsTfLogs: { findOne: mockFindLog } },
}))

const mockUpdate = vi.hoisted(() => vi.fn())
vi.mock('../players', () => ({ players: { update: mockUpdate } }))

vi.mock('fastify-plugin', () => ({ default: <T>(fn: T): T => fn }))
vi.mock('../events', () => ({ events: { on: vi.fn(), emit: vi.fn() } }))
vi.mock('../utils/safe', () => ({ safe: <T>(fn: T): T => fn }))
// the logs.tf key is absent: stored logs still get folded when a match ends
vi.mock('../environment', () => ({ environment: {} }))
vi.mock('../tasks', () => ({ tasks: { register: vi.fn(), schedule: vi.fn() } }))
vi.mock('../logger', () => ({ logger: { warn: vi.fn(), info: vi.fn() } }))
vi.mock('../games', () => ({ games: {} }))
vi.mock('../games/game-log-sink', () => ({ gameLogSink: {} }))
vi.mock('../games/match-tracker-mutex', () => ({ matchTrackerMutex: vi.fn() }))
vi.mock('./reconcile-score-with-logs-tf', () => ({ reconcileScoreWithLogsTf: vi.fn() }))
vi.mock('./upload-logs', () => ({ uploadLogs: vi.fn() }))
vi.mock('./fetch-log', () => ({ fetchLog: vi.fn(), LogsTfRateLimitError: Error }))

const played = '76561198074409147' as SteamId64
const absent = '76561198000000002' as SteamId64
// the keys logs.tf uses for the players above
const playedKey = '[U:1:114143419]'
const absentKey = '[U:1:39734274]'

function stats(overrides: Partial<LogsTfLogData['players'][string]>) {
  return { kills: 0, deaths: 0, dmg: 0, dapm: 0, heal: 0, ubers: 0, ...overrides }
}

const storedLogs = new Map<number, LogsTfLogData>()

function storeLog(
  players: Record<string, Partial<LogsTfLogData['players'][string]>>,
  gameNumber = 7,
) {
  storedLogs.set(gameNumber, {
    length: 1800,
    players: Object.fromEntries(Object.entries(players).map(([key, s]) => [key, stats(s)])),
  } as LogsTfLogData)
}

function log(overrides: Partial<LogsTfLogData['players'][string]>, gameNumber = 7) {
  storeLog({ [playedKey]: overrides }, gameNumber)
}

describe('updatePlayerRecords()', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    storedLogs.clear()
    mockFindLog.mockImplementation(({ gameNumber }: { gameNumber: number }) =>
      Promise.resolve(
        storedLogs.has(gameNumber) ? { gameNumber, data: storedLogs.get(gameNumber) } : null,
      ),
    )
    mockFindOne.mockResolvedValue({
      number: 7 as GameNumber,
      gamemode: Gamemode.sixes,
      state: GameState.ended,
      slots: [{ player: played }, { player: absent }],
    })
    mockUpdate.mockResolvedValue({} as never)
  })

  it('folds the log into the records of the players who are in it', async () => {
    log({ kills: 20, deaths: 0, dmg: 9000, dapm: 300, heal: 1200, ubers: 4 })
    await updatePlayerRecords(7 as GameNumber)

    expect(mockUpdate).toHaveBeenCalledTimes(1)
    const [steamId, factory] = mockUpdate.mock.calls[0]!

    const update = factory({
      stats: {
        totalGames: 4,
        gamesByClass: {},
        records: { [Gamemode.sixes]: { kills: { value: 25, gameNumber: 3 as GameNumber } } },
      },
    } as PlayerModel)

    expect(steamId).toBe(played)
    expect(update).toEqual({
      $set: {
        [`stats.records.${Gamemode.sixes}`]: {
          // the better kill count, already stored, survives
          kills: { value: 25, gameNumber: 3 },
          damage: { value: 9000, gameNumber: 7 },
          dpm: { value: 300, gameNumber: 7 },
          healing: { value: 1200, gameNumber: 7 },
          hpm: { value: 40, gameNumber: 7 },
          ubers: { value: 4, gameNumber: 7 },
          kd: { value: Infinity, gameNumber: 7, kills: 20, deaths: 0 },
        },
      },
    })
  })

  it('leaves players the log has no stats for alone', async () => {
    log({ kills: 1, deaths: 1 })
    await updatePlayerRecords(7 as GameNumber)

    expect(mockUpdate.mock.calls.map(([steamId]) => steamId)).toEqual([played])
  })

  it('skips the slot of a deleted player and folds the others', async () => {
    mockFindOne.mockResolvedValue({
      number: 7 as GameNumber,
      gamemode: Gamemode.sixes,
      state: GameState.ended,
      slots: [{ player: deletedUserSteamId }, { player: played }],
    })

    log({ kills: 5 })
    await expect(updatePlayerRecords(7 as GameNumber)).resolves.toBeUndefined()
    expect(mockUpdate.mock.calls.map(([steamId]) => steamId)).toEqual([played])
  })

  it('keeps the record on the earlier game when logs arrive out of order', async () => {
    // game 41's log is folded after game 42's, which was rate limited and retried
    mockFindOne.mockResolvedValue({
      number: 41 as GameNumber,
      gamemode: Gamemode.sixes,
      state: GameState.ended,
      slots: [{ player: played }],
    })

    const storedRecord = (gameNumber: number) => ({
      stats: {
        totalGames: 9,
        gamesByClass: {},
        records: {
          [Gamemode.sixes]: { kills: { value: 20, gameNumber: gameNumber as GameNumber } },
        },
      },
    })

    log({ kills: 20, deaths: 10 }, 41)
    await updatePlayerRecords(41 as GameNumber)
    const lateFold = mockUpdate.mock.calls[0]![1]({ ...storedRecord(42), steamId: played } as never)
    expect(lateFold).toEqual({
      $set: {
        [`stats.records.${Gamemode.sixes}`]: expect.objectContaining({
          kills: { value: 20, gameNumber: 41 },
        }),
      },
    })

    log({ kills: 20, deaths: 10 }, 41)
    await updatePlayerRecords(41 as GameNumber)
    const earlyFold = mockUpdate.mock.calls[1]![1]({ ...storedRecord(5), steamId: played } as never)
    expect(earlyFold).toEqual({
      $set: {
        [`stats.records.${Gamemode.sixes}`]: expect.objectContaining({
          kills: { value: 20, gameNumber: 5 },
        }),
      },
    })
  })

  it('does not fold while the game is still running', async () => {
    mockFindOne.mockResolvedValue({
      number: 7 as GameNumber,
      gamemode: Gamemode.sixes,
      state: GameState.started,
      slots: [{ player: played }],
    })
    log({ kills: 20 })

    await updatePlayerRecords(7 as GameNumber)
    expect(mockUpdate).not.toHaveBeenCalled()
  })

  it('does not fold before the log is stored', async () => {
    await updatePlayerRecords(7 as GameNumber)
    expect(mockUpdate).not.toHaveBeenCalled()
  })

  it.each([GameState.ended, GameState.interrupted])(
    'credits the final roster when the match turns %s after its log was stored',
    async state => {
      await (plugin as unknown as () => Promise<void>)()
      const onGameUpdated = vi
        .mocked(events.on)
        .mock.calls.filter(([name]) => name === 'game:updated')
        .map(([, listener]) => listener as (params: unknown) => Promise<void>)

      // the log arrived mid-match, while `played` still held the slot; `absent` substituted later
      storeLog({ [playedKey]: { kills: 20 }, [absentKey]: { kills: 5 } })
      storeLog({ [absentKey]: { kills: 99 } }, 8)
      mockFindOne.mockImplementation(({ number }: { number: number }) =>
        Promise.resolve({
          number,
          gamemode: Gamemode.sixes,
          state,
          slots: [{ player: absent }],
        }),
      )

      for (const listener of onGameUpdated) {
        await listener({
          before: { number: 7, state: GameState.started },
          after: { number: 7, state },
        })
      }

      expect(mockUpdate.mock.calls.map(([steamId]) => steamId)).toEqual([absent])
      const update = mockUpdate.mock.calls[0]![1]({ stats: { totalGames: 1, gamesByClass: {} } })
      expect(update).toEqual({
        $set: {
          [`stats.records.${Gamemode.sixes}`]: expect.objectContaining({
            kills: { value: 5, gameNumber: 7 },
          }),
        },
      })
    },
  )
})
