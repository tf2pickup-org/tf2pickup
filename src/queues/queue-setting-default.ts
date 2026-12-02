import {
  queueConfigurationSchema,
  type QueueConfiguration,
  type QueueModel,
} from '../database/models/queue.model'
import { presetOf } from './preset-of'
import { presetSettings } from './preset-settings'

// The default of a queue setting, or undefined when it has none. A preset queue defaults to its
// preset's settings.
export function queueSettingDefault(queue: QueueModel, field: keyof QueueConfiguration): unknown {
  const preset = presetOf(queue)
  if (preset) {
    const settings: Partial<QueueConfiguration> = presetSettings(preset)
    if (field in settings) {
      return settings[field]
    }
  }
  const result = queueConfigurationSchema.shape[field].safeParse(undefined)
  return result.success ? result.data : undefined
}
