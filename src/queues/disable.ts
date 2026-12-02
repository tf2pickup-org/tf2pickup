import { activityLog } from '../activity-log'
import { collections } from '../database/collections'
import type { QueueId } from '../database/models/queue.model'
import { QueueState } from '../database/models/queue-state.model'
import { errors } from '../errors'
import { events } from '../events'
import type { SteamId64 } from '../shared/types/steam-id-64'
import { engines } from './engines'
import { get } from './get'
import { playersToRemove } from './players-to-remove'
import { queueCommand } from './queue-command'

/**
 * Disables the queue and removes its players; without confirmed, only when it has none.
 * @returns false when it has players and isn't confirmed, so the queue stays enabled
 */
export async function disable(
  id: QueueId,
  actor: SteamId64,
  { confirmed = false }: { confirmed?: boolean } = {},
): Promise<boolean> {
  const queue = await get(id)
  if (!queue.enabled) {
    return true
  }

  if ((await collections.queues.countDocuments({ enabled: true })) <= 1) {
    throw errors.badRequest('at least one queue must stay enabled')
  }

  if ((await collections.queueState.findOne({ queue: id }))?.state === QueueState.launching) {
    throw errors.badRequest('the queue is launching a game')
  }

  const disabled = await queueCommand(
    'disable',
    async () => {
      if (!confirmed && (await playersToRemove(queue)) > 0) {
        return false
      }
      await collections.queues.updateOne({ _id: id }, { $set: { enabled: false } })
      return true
    },
    { reevaluate: false },
  )
  if (!disabled) {
    return false
  }
  try {
    await engines[queue.launchMode].teardown(id)
  } catch (error) {
    // a launch started after the check above
    await collections.queues.updateOne({ _id: id }, { $set: { enabled: true } })
    throw error
  }

  await activityLog.record({
    type: 'configuration change',
    key: `queues.${queue.slug}.enabled`,
    actor,
  })
  events.emit('queue:updated', { queue: id })
  return true
}
