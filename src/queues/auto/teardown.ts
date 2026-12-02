import { collections } from '../../database/collections'
import type { QueueId } from '../../database/models/queue.model'
import { tasks } from '../../tasks'
import type { Emit } from '../queue-command'
import { kickFromQueue } from './kick-from-queue'

// must run inside queueCommand(): kicks a disabled queue's players and drops its runtime state
export async function teardown(queue: QueueId, emit: Emit) {
  const players = (
    await collections.queueSlots.find({ queue, player: { $ne: null } }).toArray()
  ).map(({ player }) => player!.steamId)
  await kickFromQueue(queue, players, emit)

  await tasks.cancel('queue:readyUpTimeout', { queue })
  await tasks.cancel('queue:unready', { queue })
  await Promise.all([
    collections.queueSlots.deleteMany({ queue }),
    collections.queueState.deleteMany({ queue }),
    collections.queueMapOptions.deleteMany({ queue }),
    collections.queueMapVotes.deleteMany({ queue }),
    collections.queueFriends.deleteMany({ queue }),
  ])
}
