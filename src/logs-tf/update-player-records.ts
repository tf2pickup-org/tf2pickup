import SteamID from 'steamid'
import { collections } from '../database/collections'
import type { GameNumber } from '../database/models/game.model'
import type { LogsTfLogData } from '../database/models/logs-tf-log.model'
import { runningGameStates } from '../games/lifecycle/running-game-states'
import { players } from '../players'
import { isDeletedUser } from '../shared/types/steam-id-64'
import { mergePlayerRecords } from '../players/merge-player-records'
import { recordsFromLog } from './records-from-log'

// Folds the stored logs.tf log of a game into the bests of every player who played it. The profile
// stats tab then reads them straight off the player instead of re-reading the whole log history of
// that player on every view. Both the log and a final roster have to be there: a log can be
// uploaded while a TFTrue match is still live and still taking substitutions, so whichever lands
// last runs the fold. Merging is idempotent, so running it more than once is safe.
export async function updatePlayerRecords(
  gameNumber: GameNumber,
  fetched?: Pick<LogsTfLogData, 'length' | 'players'>,
): Promise<void> {
  const game = await collections.games.findOne(
    { number: gameNumber },
    { projection: { number: 1, gamemode: 1, slots: 1, state: 1 } },
  )
  if (!game || runningGameStates.includes(game.state)) {
    return
  }

  const data =
    fetched ??
    (
      await collections.logsTfLogs.findOne(
        { gameNumber },
        { projection: { gameNumber: 1, 'data.length': 1, 'data.players': 1 } },
      )
    )?.data
  if (!data) {
    return
  }

  await Promise.all(
    game.slots.map(async slot => {
      if (isDeletedUser(slot.player)) {
        return
      }
      const playerLog = recordsFromLog(game.number, data, new SteamID(slot.player).steam3())
      if (Object.keys(playerLog).length === 0) {
        return
      }

      await players.update(slot.player, before => ({
        $set: {
          [`stats.records.${game.gamemode}`]: mergePlayerRecords(
            before.stats.records?.[game.gamemode],
            playerLog,
            'earlierGame',
          ),
        },
      }))
    }),
  )
}
