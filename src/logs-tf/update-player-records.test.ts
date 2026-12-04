import { beforeEach, describe, expect, it, vi } from 'vitest'
import SteamID from 'steamid'
import type { GameNumber } from '../database/models/game.model'
import type { LogsTfLogData } from '../database/models/logs-tf-log.model'
import type { PlayerModel } from '../database/models/player.model'
import { Gamemode } from '../shared/types/gamemode'
import { deletedUserSteamId, type SteamId64 } from '../shared/types/steam-id-64'
import { updatePlayerRecords } from './update-player-records'

const mockFindOne = vi.hoisted(() => vi.fn())
vi.mock('../games', () => ({ games: { findOne: mockFindOne } }))

const mockUpdate = vi.hoisted(() => vi.fn())
vi.mock('../players', () => ({ players: { update: mockUpdate } }))

const played = '76561198074409147' as SteamId64
const absent = '76561198000000002' as SteamId64

function log(stats: Partial<LogsTfLogData['players'][string]>) {
  return {
    length: 1800,
    players: {
      [new SteamID(played).steam3()]: {
        kills: 0,
        deaths: 0,
        dmg: 0,
        dapm: 0,
        heal: 0,
        ubers: 0,
        ...stats,
      },
    },
  } as LogsTfLogData
}

describe('updatePlayerRecords()', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockFindOne.mockResolvedValue({
      number: 7 as GameNumber,
      gamemode: Gamemode.sixes,
      slots: [{ player: played }, { player: absent }],
    })
    mockUpdate.mockResolvedValue({} as never)
  })

  it('folds the log into the records of the players who are in it', async () => {
    await updatePlayerRecords(
      7 as GameNumber,
      log({ kills: 20, deaths: 0, dmg: 9000, dapm: 300, heal: 1200, ubers: 4 }),
    )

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
    await updatePlayerRecords(7 as GameNumber, log({ kills: 1, deaths: 1 }))

    expect(mockUpdate.mock.calls.map(([steamId]) => steamId)).toEqual([played])
  })

  it('skips the slot of a deleted player and folds the others', async () => {
    mockFindOne.mockResolvedValue({
      number: 7 as GameNumber,
      gamemode: Gamemode.sixes,
      slots: [{ player: deletedUserSteamId }, { player: played }],
    })

    await expect(updatePlayerRecords(7 as GameNumber, log({ kills: 5 }))).resolves.toBeUndefined()
    expect(mockUpdate.mock.calls.map(([steamId]) => steamId)).toEqual([played])
  })

  it('keeps the record on the earlier game when logs arrive out of order', async () => {
    // game 41's log is folded after game 42's, which was rate limited and retried
    mockFindOne.mockResolvedValue({
      number: 41 as GameNumber,
      gamemode: Gamemode.sixes,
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

    await updatePlayerRecords(41 as GameNumber, log({ kills: 20, deaths: 10 }))
    const lateFold = mockUpdate.mock.calls[0]![1]({ ...storedRecord(42), steamId: played } as never)
    expect(lateFold).toEqual({
      $set: {
        [`stats.records.${Gamemode.sixes}`]: expect.objectContaining({
          kills: { value: 20, gameNumber: 41 },
        }),
      },
    })

    await updatePlayerRecords(41 as GameNumber, log({ kills: 20, deaths: 10 }))
    const earlyFold = mockUpdate.mock.calls[1]![1]({ ...storedRecord(5), steamId: played } as never)
    expect(earlyFold).toEqual({
      $set: {
        [`stats.records.${Gamemode.sixes}`]: expect.objectContaining({
          kills: { value: 20, gameNumber: 5 },
        }),
      },
    })
  })
})
