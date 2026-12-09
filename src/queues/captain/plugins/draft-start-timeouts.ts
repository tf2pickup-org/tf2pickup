import fp from 'fastify-plugin'
import { tasks } from '../../../tasks'
import { draftStart } from '../draft-start'

export default fp(
  // eslint-disable-next-line @typescript-eslint/require-await
  async () => {
    tasks.register('queue/captain:draftStart', async ({ queue, token }) => {
      await draftStart(queue, token)
    })
  },
  { name: 'captain draft start' },
)
