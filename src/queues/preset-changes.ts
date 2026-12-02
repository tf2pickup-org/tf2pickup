import { isEqual } from 'es-toolkit'
import type { QueueConfiguration, QueueModel } from '../database/models/queue.model'
import { presetOf } from './preset-of'
import { presetSettings } from './preset-settings'

// The preset's settings an admin has changed on its queue; none for a custom queue.
export function presetChanges(queue: QueueModel): (keyof QueueConfiguration)[] {
  const preset = presetOf(queue)
  if (!preset) {
    return []
  }
  return Object.entries(presetSettings(preset))
    .filter(([key, value]) => !isEqual(queue[key as keyof QueueConfiguration], value))
    .map(([key]) => key as keyof QueueConfiguration)
}
