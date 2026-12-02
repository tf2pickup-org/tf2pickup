import { isEqual } from 'es-toolkit'
import type { MapPoolEntry } from '../database/models/map-pool-entry.model'
import type { QueueModel } from '../database/models/queue.model'
import { presetOf } from './preset-of'
import { presetSettings } from './preset-settings'

type PresetSetting = keyof ReturnType<typeof presetSettings>

// The preset's settings an admin has changed on its queue; none for a custom queue.
export function presetChanges(queue: QueueModel): PresetSetting[] {
  const preset = presetOf(queue)
  if (!preset) {
    return []
  }
  const { maps, ...settings } = presetSettings(preset)
  const changes = Object.entries(settings)
    .filter(([key, value]) => !isEqual(queue[key as PresetSetting], value))
    .map(([key]) => key as PresetSetting)
  return isEqual(mapPool(queue.maps), mapPool(maps)) ? changes : [...changes, 'maps']
}

// a map's play history isn't the admin's change
function mapPool(maps: MapPoolEntry[]) {
  return maps.map(({ name, execConfig }) => [name, execConfig ?? ''])
}
