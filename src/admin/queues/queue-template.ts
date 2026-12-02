import { omit } from 'es-toolkit'
import type { MapPoolEntry } from '../../database/models/map-pool-entry.model'
import {
  createQueueSchema,
  queueConfigurationSchema,
  type QueueConfiguration,
} from '../../database/models/queue.model'
import { errors } from '../../errors'
import { queues } from '../../queues'
import { queuePresets } from '../../queues/presets'
import type { Gamemode } from '../../shared/types/gamemode'

interface QueueTemplate {
  gamemode?: Gamemode
  settings: Partial<QueueConfiguration>
  maps: MapPoolEntry[]
}

// What a new queue copies: "preset:<slug>" is a preset as defined, "queue:<slug>" an existing
// queue as it is now (its map pool without play history), and an empty value copies nothing.
export async function queueTemplate(value: string): Promise<QueueTemplate> {
  if (value === '') {
    return { settings: {}, maps: [] }
  }
  const [, kind, slug] = /^(preset|queue):(.+)$/.exec(value) ?? []
  if (!slug) {
    throw errors.badRequest(`invalid template ${value}`)
  }
  if (kind === 'preset') {
    const preset = queuePresets.find(p => p.slug === slug)
    if (!preset) {
      throw errors.badRequest(`no ${slug} preset`)
    }
    return {
      gamemode: preset.gamemode,
      settings: settingsOf(createQueueSchema.parse(preset)),
      maps: preset.maps,
    }
  }
  const queue = await queues.bySlug(slug)
  return {
    gamemode: queue.gamemode,
    settings: settingsOf(queue),
    maps: queue.maps.map(map => omit(map, ['cooldown'])),
  }
}

function settingsOf(source: QueueConfiguration): Partial<QueueConfiguration> {
  // the new queue has a name of its own
  return omit(queueConfigurationSchema.parse(source), ['name'])
}
