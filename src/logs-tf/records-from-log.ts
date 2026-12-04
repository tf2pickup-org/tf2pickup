import type { GameNumber } from '../database/models/game.model'
import type { LogsTfLogData } from '../database/models/logs-tf-log.model'
import type { PlayerRecords } from '../database/models/player.model'

// A single parsed logs.tf log, turned into the bests it sets for one player. Zero is never a
// record worth keeping, so a stat nobody touched is simply missing.
export function recordsFromLog(
  gameNumber: GameNumber,
  log: Pick<LogsTfLogData, 'length' | 'players'>,
  playerKey: string,
): PlayerRecords {
  const stats = log.players[playerKey]
  if (stats === undefined) {
    return {}
  }

  const minutes = log.length / 60
  const records: PlayerRecords = {}
  const consider = (key: Exclude<keyof PlayerRecords, 'kd'>, value: number) => {
    if (value > 0) {
      records[key] = { value, gameNumber }
    }
  }

  consider('kills', stats.kills)
  consider('dpm', stats.dapm)
  consider('damage', stats.dmg)
  consider('deaths', stats.deaths)
  consider('healing', stats.heal)
  consider('hpm', minutes > 0 ? stats.heal / minutes : 0)
  consider('ubers', stats.ubers)

  // a K/D of a player who killed nothing is not a record worth showing either
  if (stats.kills > 0) {
    records.kd = {
      value: stats.deaths > 0 ? stats.kills / stats.deaths : Infinity,
      gameNumber,
      kills: stats.kills,
      deaths: stats.deaths,
    }
  }

  return records
}
