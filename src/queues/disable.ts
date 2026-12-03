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
 * Disables the queue and removes its players, as long as they are no more than the admin confirmed.
 * @returns false when it has more players than confirmed, so the queue stays enabled
 */
export async function disable(
  id: QueueId,
  actor: SteamId64,
  { confirmedPlayers = 0 }: { confirmedPlayers?: number } = {},
): Promise<boolean> {
  const queue = await queueCommand(
    'disable',
    async emit => {
      const queue = await get(id)
      if (!queue.enabled) {
        return undefined
      }
      if ((await collections.queues.countDocuments({ enabled: true })) <= 1) {
        throw errors.badRequest('at least one queue must stay enabled')
      }
      if ((await collections.queueState.findOne({ queue: id }))?.state === QueueState.launching) {
        throw errors.badRequest('the queue is launching a game')
      }
      if ((await playersToRemove(queue)) > confirmedPlayers) {
        return null
      }
      await engines[queue.launchMode].teardown(id, emit)
      await collections.queues.updateOne({ _id: id }, { $set: { enabled: false } })
      return queue
    },
    { reevaluate: false },
  )
  if (queue === null) {
    return false
  }
  if (queue) {
    await activityLog.record({
      type: 'configuration change',
      key: `queues.${queue.slug}.enabled`,
      actor,
    })
    events.emit('queue:updated', { queue: id })
  }
  return true
}
