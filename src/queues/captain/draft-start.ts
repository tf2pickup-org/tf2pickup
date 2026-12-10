import { collections } from '../../database/collections'
import type { QueueId } from '../../database/models/queue.model'
import { QueueState } from '../../database/models/queue-state.model'
import { queueCommand } from '../queue-command'
import { get } from '../get'
import { captainMachine } from './machine'

export async function draftStart(queue: QueueId, token: string) {
  await queueCommand(
    'captain-draft-start',
    async emit => {
      const [settings, state] = await Promise.all([
        get(queue),
        collections.queueState.findOne({ queue }),
      ])
      // a task already claimed before cancellation may be waiting for the lock
      if (
        settings.launchMode !== 'captain' ||
        state?.state !== QueueState.ready ||
        state.captainReady?.token !== token
      )
        return

      while (await captainMachine.step(settings, emit, { draftDue: true }));
    },
    { reevaluate: false },
  )
}
