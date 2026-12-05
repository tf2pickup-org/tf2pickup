import fp from 'fastify-plugin'
import { format } from 'date-fns'
import { collections } from '../../database/collections'
import { GameEventType } from '../../database/models/game-event.model'
import type { GameModel } from '../../database/models/game.model'
import { events } from '../../events'
import type { SteamId64 } from '../../shared/types/steam-id-64'
import { safe } from '../../utils/safe'

// The activity heatmap on a profile counts games launched per day. They are counted when the game
// is created (and when a substitute takes a slot) instead of aggregating the games of that player
// on every view. The heatmap only shows the last year, and a day costs one key, so the stored map
// stays small.
function launchDay(game: GameModel) {
  return format(game.events[0].at, 'yyyy-MM-dd')
}

function countLaunch(day: string, steamId: SteamId64) {
  return collections.players.updateOne(
    { steamId },
    { $inc: { [`stats.activity.${day}`]: 1 } },
    { upsert: false },
  )
}

export default fp(
  // eslint-disable-next-line @typescript-eslint/require-await
  async () => {
    events.on(
      'game:created',
      safe(async ({ game }) => {
        const day = launchDay(game)
        await Promise.all(
          [...new Set(game.slots.map(slot => slot.player))].map(player => countLaunch(day, player)),
        )
      }),
    )

    events.on(
      'game:playerReplaced',
      safe(async ({ game, replacee, replacement, slotId }) => {
        // a player taking back their own slot did not launch another game
        if (replacee === replacement) {
          return
        }
        // a player already holding another slot of this game was counted when it was created
        if (game.slots.some(slot => slot.id !== slotId && slot.player === replacement)) {
          return
        }
        // the event being handled names the replacement once; any other mention means they
        // already took part in this game (got replaced and came back, or substituted before)
        const mentions = game.events.filter(
          e =>
            e.event === GameEventType.playerReplaced &&
            (e.replacee === replacement || e.replacement === replacement),
        )
        if (mentions.length > 1) {
          return
        }
        await countLaunch(launchDay(game), replacement)
      }),
    )
  },
  {
    name: 'record game activity',
  },
)
