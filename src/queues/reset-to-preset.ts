import type { QueueId } from '../database/models/queue.model'
import { errors } from '../errors'
import { mapPool } from '../maps/pool'
import type { SteamId64 } from '../shared/types/steam-id-64'
import { get } from './get'
import { presetChanges } from './preset-changes'
import { presetOf } from './preset-of'
import { presetSettings } from './preset-settings'
import { update } from './update'

export async function resetToPreset(id: QueueId, actor: SteamId64) {
  const queue = await get(id)
  const preset = presetOf(queue)
  if (!preset) {
    throw errors.badRequest(`queue ${queue.slug} is not a preset`)
  }
  const { maps, ...settings } = presetSettings(preset)
  if (presetChanges(queue).includes('maps')) {
    const cooldowns = new Map(queue.maps.map(({ name, cooldown }) => [name, cooldown]))
    await mapPool.set(
      id,
      maps.map(map => {
        const cooldown = cooldowns.get(map.name)
        return cooldown === undefined ? map : { ...map, cooldown }
      }),
    )
  }
  return await update(id, settings, actor)
}
