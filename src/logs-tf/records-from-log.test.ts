import { describe, expect, it } from 'vitest'
import type { GameNumber } from '../database/models/game.model'
import type { LogsTfLogData } from '../database/models/logs-tf-log.model'
import { recordsFromLog } from './records-from-log'

const playerKey = '[U:1:114143419]'

function log(stats: Partial<LogsTfLogData['players'][string]>, length = 1800) {
  return {
    length,
    players: { [playerKey]: { kills: 0, deaths: 0, dmg: 0, dapm: 0, heal: 0, ubers: 0, ...stats } },
  } as Pick<LogsTfLogData, 'length' | 'players'>
}

describe('recordsFromLog()', () => {
  it('reads the single-game bests out of one log', () => {
    expect(
      recordsFromLog(
        7 as GameNumber,
        log({ kills: 20, deaths: 10, dmg: 9000, dapm: 300 }),
        playerKey,
      ),
    ).toEqual({
      kills: { value: 20, gameNumber: 7 },
      dpm: { value: 300, gameNumber: 7 },
      damage: { value: 9000, gameNumber: 7 },
      deaths: { value: 10, gameNumber: 7 },
      kd: { value: 2, gameNumber: 7, kills: 20, deaths: 10 },
    })
  })

  it('keeps nothing a player did not do', () => {
    const records = recordsFromLog(7 as GameNumber, log({ kills: 5, heal: 1200 }, 1800), playerKey)
    expect(records).toEqual({
      kills: { value: 5, gameNumber: 7 },
      healing: { value: 1200, gameNumber: 7 },
      hpm: { value: 40, gameNumber: 7 },
      kd: { value: Infinity, gameNumber: 7, kills: 5, deaths: 0 },
    })
    expect(records.deaths).toBeUndefined()
    expect(records.ubers).toBeUndefined()
  })

  it('counts a game the player never died in as an infinite K/D', () => {
    const { kd } = recordsFromLog(7 as GameNumber, log({ kills: 12, deaths: 0 }), playerKey)
    expect(kd).toEqual({ value: Infinity, gameNumber: 7, kills: 12, deaths: 0 })
  })

  it('has no K/D record for a player who killed nothing', () => {
    expect(
      recordsFromLog(7 as GameNumber, log({ kills: 0, deaths: 0 }), playerKey).kd,
    ).toBeUndefined()
  })

  it('has no records for a player who is not in the log', () => {
    expect(recordsFromLog(7 as GameNumber, log({ kills: 5 }), '[U:1:1]')).toEqual({})
  })
})
