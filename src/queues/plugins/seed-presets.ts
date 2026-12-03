import fp from 'fastify-plugin'
import { seedPresets } from '../seed-presets'

export default fp(
  // eslint-disable-next-line @typescript-eslint/require-await
  async app => {
    app.addHook('onReady', seedPresets)
  },
  { name: 'seed preset queues' },
)
