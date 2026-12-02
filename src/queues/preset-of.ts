import type { QueueModel } from '../database/models/queue.model'
import { queuePresets, type QueuePreset } from './presets'

// A queue is a preset's while it has the preset's slug, gamemode and launch mode.
export function presetOf(
  queue: Pick<QueueModel, 'slug' | 'gamemode' | 'launchMode'>,
): QueuePreset | undefined {
  return queuePresets.find(
    preset =>
      preset.slug === queue.slug &&
      preset.gamemode === queue.gamemode &&
      preset.launchMode === queue.launchMode,
  )
}
