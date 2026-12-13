import fp from 'fastify-plugin'
import { events } from '../../events'
import { logger } from '../../logger'
import { safe } from '../../utils/safe'
import { launchGame } from '../launch-game'
import { autoEngine } from '../../queues/auto'
import { assignGameServer } from '../assign-game-server'
import { configure } from '../rcon/configure'
import { getOrphanedGames } from '../get-orphaned-games'
import { collections } from '../../database/collections'
import { GameState } from '../../database/models/game.model'

export default fp(
  // eslint-disable-next-line @typescript-eslint/require-await
  async app => {
    events.on(
      'queue:launching',
      safe(async snapshot => {
        if (snapshot.queue.launchMode !== 'auto') {
          return
        }

        try {
          await launchGame(snapshot)
        } catch (error) {
          logger.error(
            { error, queue: snapshot.queue._id },
            'failed to launch game; reverting queue',
          )
          await autoEngine.launchFailed(snapshot.queue._id)
        }
      }),
    )

    app.addHook('onListen', async () => {
      // Resume assigned games before assigning orphans so we don't configure them twice.
      const pendingGames = await collections.games
        .find(
          {
            state: { $in: [GameState.created, GameState.configuring] },
            gameServer: { $exists: true },
          },
          { projection: { number: 1 } },
        )
        .toArray()

      for (const game of pendingGames) {
        logger.info({ gameNumber: game.number }, 'resuming configure after restart')
        void configure(game.number)
      }

      const orphanedGames = await getOrphanedGames()
      for (const game of orphanedGames) {
        try {
          await assignGameServer(game.number, { retries: 3 })
          void configure(game.number)
        } catch (error) {
          logger.error(
            { error, gameNumber: game.number },
            'failed to assign server to orphaned game',
          )
        }
      }
    })
  },
  {
    name: 'launch new game',
    encapsulate: true,
  },
)
