import { describe, expect, it } from 'vitest'
import type { GameNumber } from '../database/models/game.model'
import type { PlayerRecords } from '../database/models/player.model'
import { mergePlayerRecords } from './merge-player-records'

const record = (value: number, gameNumber: number): PlayerRecords['kills'] => ({
  value,
  gameNumber: gameNumber as GameNumber,
})

const kd = (kills: number, deaths: number, gameNumber: number): PlayerRecords['kd'] => ({
  value: deaths > 0 ? kills / deaths : Infinity,
  gameNumber: gameNumber as GameNumber,
  kills,
  deaths,
})

describe('mergePlayerRecords()', () => {
  it('keeps the better value of every record', () => {
    expect(
      mergePlayerRecords(
        { kills: record(20, 1), damage: record(11000, 1) },
        { kills: record(15, 2), damage: record(12000, 2) },
        'earlierGame',
      ),
    ).toEqual({ kills: record(20, 1), damage: record(12000, 2) })
  })

  it('keeps the earlier game on a tie, whichever log arrived first', () => {
    // the later game arrives first because its fetch was not rate limited
    expect(
      mergePlayerRecords({ kills: record(20, 2) }, { kills: record(20, 1) }, 'earlierGame'),
    ).toEqual({ kills: record(20, 1) })
    expect(
      mergePlayerRecords({ kills: record(20, 1) }, { kills: record(20, 2) }, 'earlierGame'),
    ).toEqual({ kills: record(20, 1) })
  })

  it('adds records the stored set has none of', () => {
    expect(
      mergePlayerRecords({ kills: record(20, 1) }, { ubers: record(8, 2) }, 'earlierGame'),
    ).toEqual({ kills: record(20, 1), ubers: record(8, 2) })
  })

  it('takes either side when one of them has nothing', () => {
    expect(mergePlayerRecords(undefined, { kills: record(3, 1) }, 'earlierGame')).toEqual({
      kills: record(3, 1),
    })
    expect(mergePlayerRecords({ kills: record(3, 1) }, undefined, 'earlierGame')).toEqual({
      kills: record(3, 1),
    })
  })

  describe('merging instances', () => {
    it('keeps the primary record on a tie, as game numbers mean nothing across instances', () => {
      expect(
        mergePlayerRecords({ kills: record(20, 103) }, { kills: record(20, 1) }, 'primary'),
      ).toEqual({ kills: record(20, 103) })
    })
  })

  describe('K/D', () => {
    it('prefers a higher ratio, and an undying game over any dying one', () => {
      expect(
        mergePlayerRecords({ kd: kd(30, 10, 1) }, { kd: kd(3, 0, 2) }, 'earlierGame').kd,
      ).toEqual(kd(3, 0, 2))
    })

    it('prefers the more kills of two undying games', () => {
      expect(
        mergePlayerRecords({ kd: kd(3, 0, 2) }, { kd: kd(12, 0, 3) }, 'earlierGame').kd,
      ).toEqual(kd(12, 0, 3))
    })

    it('keeps the earlier of two equal ratios, whichever arrived first', () => {
      expect(
        mergePlayerRecords({ kd: kd(20, 10, 2) }, { kd: kd(10, 5, 1) }, 'earlierGame').kd,
      ).toEqual(kd(10, 5, 1))
    })

    it('keeps the earlier of two undying games with the same kills', () => {
      expect(
        mergePlayerRecords({ kd: kd(12, 0, 2) }, { kd: kd(12, 0, 1) }, 'earlierGame').kd,
      ).toEqual(kd(12, 0, 1))
    })

    it('keeps the primary K/D on a tie when merging instances', () => {
      expect(
        mergePlayerRecords({ kd: kd(10, 5, 101) }, { kd: kd(20, 10, 4) }, 'primary').kd,
      ).toEqual(kd(10, 5, 101))
    })
  })
})
