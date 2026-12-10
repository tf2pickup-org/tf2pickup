import type { QueueId } from '../../../database/models/queue.model'
import { tasks } from '../../../tasks'

export const draftStartTimer = {
  start: async (queue: QueueId, token: string, deadline: Date) => {
    await tasks.schedule('queue/captain:draftStart', Math.max(0, deadline.getTime() - Date.now()), {
      queue,
      token,
    })
  },
} as const
