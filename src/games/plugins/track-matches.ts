import fp from 'fastify-plugin'
import { collections } from '../../database/collections'
import { events } from '../../events'
import { safe } from '../../utils/safe'
import { matchTrackerMutex } from '../match-tracker-mutex'
import { trackMatch } from '../track-match'

export default fp(
  // eslint-disable-next-line @typescript-eslint/require-await
  async () => {
    events.on(
      'gamelog:message',
      safe(async ({ message }) => {
        await trackMatch(message.password, message.payload)
      }),
    )
    events.on(
      'game:ended',
      safe(async ({ game }) => {
        await matchTrackerMutex(game.number, async () => {
          await collections.gamesRoundProgress.deleteOne({ gameNumber: game.number })
        })
      }),
    )
  },
  {
    name: 'track matches',
    encapsulate: true,
  },
)
