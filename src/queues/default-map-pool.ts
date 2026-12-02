import type { MapPoolEntry } from '../database/models/map-pool-entry.model'
import type { Gamemode } from '../shared/types/gamemode'
import { queuePresets } from './presets'

// The map pool a new custom queue of this gamemode starts with; every preset of a gamemode shares it.
export function defaultMapPool(gamemode: Gamemode): MapPoolEntry[] {
  return queuePresets.find(preset => preset.gamemode === gamemode)?.maps ?? []
}
