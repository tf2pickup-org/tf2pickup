import fp from 'fastify-plugin'
import { ValueType } from '@opentelemetry/api'
import { events } from '../../events'
import { meter } from '../../otel'
import { safe } from '../../utils/safe'
import { trackMatch } from '../track-match'

const eventCounter = meter.createCounter('tf2pickup.games.events.count', {
  description: 'Game events that come from the gameserver',
  unit: '1',
  valueType: ValueType.INT,
})

export default fp(
  // eslint-disable-next-line @typescript-eslint/require-await
  async () => {
    events.on(
      'gamelog:message',
      safe(async ({ message }) => {
        const gameNumber = await trackMatch(message.password, message.payload)
        eventCounter.add(1, {
          'tf2pickup.games.event.handled': gameNumber !== undefined,
          ...(gameNumber !== undefined ? { 'tf2pickup.game.number': gameNumber } : {}),
        })
      }),
    )
  },
  {
    name: 'track matches',
    encapsulate: true,
  },
)
