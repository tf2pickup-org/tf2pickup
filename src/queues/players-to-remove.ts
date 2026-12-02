import { collections } from '../database/collections'
import type { QueueModel } from '../database/models/queue.model'

// everyone disabling the queue removes, a captain draft's locked members too
export async function playersToRemove(queue: Pick<QueueModel, '_id' | 'launchMode'>) {
  return queue.launchMode === 'auto'
    ? await collections.queueSlots.countDocuments({ queue: queue._id, player: { $ne: null } })
    : await collections.captainPool.countDocuments({ queue: queue._id })
}
