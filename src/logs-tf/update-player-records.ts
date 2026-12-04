import SteamID from 'steamid'
import { games } from '../games'
import type { GameNumber } from '../database/models/game.model'
import type { LogsTfLogData } from '../database/models/logs-tf-log.model'
import { players } from '../players'
import { isDeletedUser } from '../shared/types/steam-id-64'
import { mergePlayerRecords } from '../players/merge-player-records'
import { recordsFromLog } from './records-from-log'

// Folds a freshly parsed logs.tf log into the bests stored on every player who played the game.
// The profile stats tab then reads them straight off the player instead of re-reading the whole
// log history of that player on every view. Merging is idempotent, so a retried fetch is safe.
export async function updatePlayerRecords(
  gameNumber: GameNumber,
  log: LogsTfLogData,
): Promise<void> {
  const game = await games.findOne({ number: gameNumber }, ['number', 'gamemode', 'slots'])

  await Promise.all(
    game.slots.map(async slot => {
      if (isDeletedUser(slot.player)) {
        return
      }
      const playerLog = recordsFromLog(game.number, log, new SteamID(slot.player).steam3())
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
