import { collections } from '../../../database/collections'
import type { QueueModel } from '../../../database/models/queue.model'
import { QueueState } from '../../../database/models/queue-state.model'
import { getState } from '../../get-state'
import type { Emit } from '../../queue-command'
import { captainRoles } from '../captain-roles'
import { getPool } from '../get-pool'
import { poolReadiness } from '../pool-readiness'
import { decideCaptain } from './decide-captain'
import { toCountdown } from './to-countdown'
import { toDrafting } from './to-drafting'
import { toReady } from './to-ready'
import { toWaiting } from './to-waiting'

// Must run inside queueCommand(); says whether the queue moved to another state. A draft starts
// once the countdown runs out (draftDue), or at once when the queue has no countdown.
export async function step(
  queue: QueueModel,
  emit: Emit,
  { draftDue = false }: { draftDue?: boolean } = {},
): Promise<boolean> {
  const [state, pool] = await Promise.all([getState(queue._id), getPool(queue._id)])
  const { full } = poolReadiness(captainRoles(queue.gamemode), pool)
  switch (decideCaptain(state, { full, allReady: pool.every(member => member.ready) })) {
    case null:
      return false
    case QueueState.waiting:
      await toWaiting(queue, emit)
      return true
    case QueueState.ready:
      await toReady(queue, emit, pool)
      return true
    case QueueState.drafting: {
      const phase = (await collections.queueState.findOne({ queue: queue._id }))?.captainReady
      // a running countdown keeps the deadline players were shown, even if the delay changed
      if (draftDue || (queue.draftStartDelay === 0 && !phase?.draftCountdown)) {
        await toDrafting(queue, emit, pool)
        return true
      }
      if (phase && !phase.draftCountdown) {
        await toCountdown(queue, emit, phase)
      }
      return false
    }
  }
}
