import { describe, expect, it } from 'vitest'
import type { GameNumber } from '../database/models/game.model'
import type { PlayerRecords } from '../database/models/player.model'
import { mergePlayerRecords } from './merge-player-records'

const record = (value: number, gameNumber: number): PlayerRecords['kills'] => ({
  value,
  gameNumber: gameNumber as GameNumber,
})

describe('mergePlayerRecords()', () => {
  it('keeps the better value of every record', () => {
    expect(
      mergePlayerRecords(
        { kills: record(20, 1), damage: record(11000, 1) },
        { kills: record(15, 2), damage: record(12000, 2) },
      ),
    ).toEqual({ kills: record(20, 1), damage: record(12000, 2) })
  })

  it('keeps the record it was given first on a tie, which is the earlier game', () => {
    expect(mergePlayerRecords({ kills: record(20, 1) }, { kills: record(20, 2) })).toEqual({
      kills: record(20, 1),
    })
  })

  it('adds records the stored set has none of', () => {
    expect(mergePlayerRecords({ kills: record(20, 1) }, { ubers: record(8, 2) })).toEqual({
      kills: record(20, 1),
      ubers: record(8, 2),
    })
  })

  it('takes either side when one of them has nothing', () => {
    expect(mergePlayerRecords(undefined, { kills: record(3, 1) })).toEqual({
      kills: record(3, 1),
    })
    expect(mergePlayerRecords({ kills: record(3, 1) }, undefined)).toEqual({
      kills: record(3, 1),
    })
  })

  describe('K/D', () => {
    it('prefers a higher ratio, and an undying game over any dying one', () => {
      expect(
        mergePlayerRecords(
          { kd: { ...record(3, 1)!, kills: 30, deaths: 10 } },
          { kd: { ...record(Infinity, 2)!, kills: 3, deaths: 0 } },
        ).kd,
      ).toEqual({ value: Infinity, gameNumber: 2, kills: 3, deaths: 0 })
    })

    it('prefers the more kills of two undying games', () => {
      expect(
        mergePlayerRecords(
          { kd: { ...record(Infinity, 2)!, kills: 3, deaths: 0 } },
          { kd: { ...record(Infinity, 3)!, kills: 12, deaths: 0 } },
        ).kd,
      ).toEqual({ value: Infinity, gameNumber: 3, kills: 12, deaths: 0 })
    })

    it('keeps the earlier of two equal ratios', () => {
      expect(
        mergePlayerRecords(
          { kd: { ...record(2, 1)!, kills: 10, deaths: 5 } },
          { kd: { ...record(2, 2)!, kills: 20, deaths: 10 } },
        ).kd,
      ).toEqual({ value: 2, gameNumber: 1, kills: 10, deaths: 5 })
    })
  })
})
