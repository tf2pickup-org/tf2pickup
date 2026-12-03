import { createQueueSchema, type QueueModel } from '../database/models/queue.model'
import type { QueuePreset } from './presets'

// What a preset sets on its queue; everything else is a plain queue default.
export function presetSettings(
  preset: QueuePreset,
): Pick<QueueModel, 'name' | 'requireVerification' | 'skillThreshold' | 'maps'> {
  const { name, requireVerification, skillThreshold } = createQueueSchema.parse(preset)
  return { name, requireVerification, skillThreshold, maps: preset.maps }
}
