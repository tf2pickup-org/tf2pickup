import { describe, expect, it } from 'vitest'
import { mapPoolSchema } from '../database/models/map-pool-entry.model'
import { Gamemode } from '../shared/types/gamemode'
import { defaultMapPool } from './default-map-pool'
import { queuePresets } from './presets'

describe.each(Object.values(Gamemode))('defaultMapPool(%s)', gamemode => {
  it('is a pool a queue can be enabled with', () => {
    expect(() => mapPoolSchema.parse(defaultMapPool(gamemode))).not.toThrow()
  })

  it("is every preset's pool of that gamemode", () => {
    for (const preset of queuePresets.filter(preset => preset.gamemode === gamemode)) {
      expect(preset.maps).toEqual(defaultMapPool(gamemode))
    }
  })
})

it.each([
  [Gamemode.sixes, { name: 'cp_process_f12', execConfig: 'etf2l_6v6_5cp' }],
  [Gamemode.sixes, { name: 'koth_product_final', execConfig: 'etf2l_6v6_koth' }],
  [Gamemode.highlander, { name: 'koth_product_final', execConfig: 'etf2l_9v9_koth' }],
  [Gamemode.highlander, { name: 'pl_upward_f12', execConfig: 'etf2l_9v9_stopwatch' }],
  [Gamemode.ultiduo, { name: 'ultiduo_baloo_v2', execConfig: 'etf2l_ultiduo' }],
  [Gamemode.bball, { name: 'bball_tf_v2', execConfig: 'etf2l_bball' }],
  [Gamemode.fours, { name: 'koth_product_final' }],
  [Gamemode.ultitrio, { name: 'ultitrio_caffa_final8' }],
])('gives %s %o', (gamemode, map) => {
  expect(defaultMapPool(gamemode)).toContainEqual(map)
})

it.each([Gamemode.fours, Gamemode.ultitrio])('gives %s no configs', gamemode => {
  expect(defaultMapPool(gamemode).filter(({ execConfig }) => execConfig !== undefined)).toEqual([])
})
