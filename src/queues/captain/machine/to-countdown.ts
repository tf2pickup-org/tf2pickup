import { collections } from '../../../database/collections'
import type { QueueModel } from '../../../database/models/queue.model'
import { tasks } from '../../../tasks'
import type { Emit } from '../../queue-command'
import type { ReadyPhase } from '../types/ready-phase'
import { readyTimers } from './ready-timers'

// The queue stays ready while the countdown runs, so players joining now are readied straight away.
export async function toCountdown(queue: QueueModel, emit: Emit, phase: ReadyPhase) {
  const startedAt = new Date()
  const draftCountdown = {
    startedAt,
    deadline: new Date(startedAt.getTime() + queue.draftStartDelay),
  }
  await readyTimers.stop(queue._id)
  await collections.queueState.updateOne(
    { queue: queue._id },
    { $set: { 'captainReady.draftCountdown': draftCountdown } },
  )
  await tasks.schedule('queue/captain:draftStart', queue.draftStartDelay, {
    queue: queue._id,
    token: phase.token,
  })
  emit('queue/captainPool:updated', { queue: queue._id })
}
