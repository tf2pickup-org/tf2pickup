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

it('gives 6v6 the ETF2L 6v6 configs and 4v4 no configs', () => {
  expect(defaultMapPool(Gamemode.sixes)).toContainEqual({
    name: 'cp_process_f12',
    execConfig: 'etf2l_6v6_5cp',
  })
  expect(defaultMapPool(Gamemode.fours)).toContainEqual({ name: 'koth_product_final' })
})
