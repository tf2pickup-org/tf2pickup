import { subMonths } from 'date-fns'
import SteamID from 'steamid'
import type { AnyBulkWriteOperation, StrictUpdateFilter } from 'mongodb'
import { collections } from '../database/collections'
import { logger } from '../logger'
import { recordsFromLog } from '../logs-tf/records-from-log'
import { runningGameStates } from '../games/lifecycle/running-game-states'
import { GameEventType } from '../database/models/game-event.model'
import type { LogsTfLogModel } from '../database/models/logs-tf-log.model'
import type { PlayerModel, PlayerRecords } from '../database/models/player.model'
import { mergePlayerRecords } from '../players/merge-player-records'
import type { Gamemode } from '../shared/types/gamemode'
import type { SteamId64 } from '../shared/types/steam-id-64'

// The records and the activity heatmap on a profile used to be derived from the games and the
// logs.tf logs of that player on every view. Both are stored on the player now, so they are
// calculated once, here.
const chunkSize = 200

export async function up() {
  await backfillActivity()
  await backfillRecords()
}

async function backfillActivity() {
  // the heatmap shows a year; keeping a bit more gives the profile some room to grow
  const since = subMonths(new Date(), 26)
  const writes: AnyBulkWriteOperation<PlayerModel>[] = []
  let launchCount = 0

  const flush = async () => {
    if (writes.length > 0) {
      await collections.players.bulkWrite(writes)
      writes.length = 0
    }
  }

  // one game launch counts per player taking part in the game, keyed by the day the game was
  // created. The participants are the current slots plus everyone a replacement event names, as a
  // set, so a player who was replaced or came back is counted once. Only a player whose history was
  // anonymized by a delete cannot be counted.
  const launches = collections.games.aggregate<{ player: SteamId64; day: string; count: number }>([
    { $match: { 'events.0.at': { $gte: since } } },
    {
      $project: {
        day: {
          $dateToString: {
            format: '%Y-%m-%d',
            date: { $arrayElemAt: ['$events.at', 0] },
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          },
        },
        replacements: {
          $filter: {
            input: '$events',
            cond: { $eq: ['$$this.event', GameEventType.playerReplaced] },
          },
        },
        slots: 1,
      },
    },
    {
      $project: {
        day: 1,
        player: {
          $setUnion: ['$slots.player', '$replacements.replacee', '$replacements.replacement'],
        },
      },
    },
    { $unwind: '$player' },
    { $group: { _id: { player: '$player', day: '$day' }, count: { $sum: 1 } } },
    { $project: { _id: 0, player: '$_id.player', day: '$_id.day', count: 1 } },
  ])

  while (await launches.hasNext()) {
    const launch = await launches.next()
    if (!launch) {
      continue
    }

    writes.push({
      updateOne: {
        filter: { steamId: launch.player },
        // a migration is rerun from scratch when it fails halfway through, so the grouped total
        // is written, never added to whatever an earlier attempt left behind
        update: { $set: { [`stats.activity.${launch.day}`]: launch.count } },
      },
    })
    launchCount += launch.count

    if (writes.length >= chunkSize) {
      await flush()
    }
  }

  await flush()
  logger.info(`computed ${launchCount} historical player launches for the game activity backfill`)
}

async function backfillRecords() {
  const best = new Map<SteamId64, Map<Gamemode, PlayerRecords>>()

  type LogEntry = Pick<LogsTfLogModel, 'gameNumber' | 'data'>

  const fold = async (entries: LogEntry[]) => {
    const gamemodes = new Map(
      (
        await collections.games
          .find(
            { number: { $in: entries.map(({ gameNumber }) => gameNumber) } },
            { projection: { number: 1, gamemode: 1, state: 1 } },
          )
          .toArray()
      )
        // a live game's roster can still change; the end-of-match listener folds it once it finishes
        .filter(({ state }) => !runningGameStates.includes(state))
        .map(({ number, gamemode }) => [number, gamemode]),
    )

    for (const { gameNumber, data } of entries) {
      const gamemode = gamemodes.get(gameNumber)
      if (!gamemode) {
        continue
      }

      for (const playerKey of Object.keys(data.players)) {
        const steamId = toSteamId64(playerKey)
        if (!steamId) {
          continue
        }

        const records = recordsFromLog(gameNumber, data, playerKey)
        if (Object.keys(records).length === 0) {
          continue
        }
        const perGamemode = best.get(steamId) ?? new Map<Gamemode, PlayerRecords>()
        perGamemode.set(
          gamemode,
          mergePlayerRecords(perGamemode.get(gamemode), records, 'earlierGame'),
        )
        best.set(steamId, perGamemode)
      }
    }
  }

  const cursor = collections.logsTfLogs
    .find({}, { projection: { gameNumber: 1, 'data.length': 1, 'data.players': 1 } })
    .sort({ gameNumber: 1 })

  const chunk: LogEntry[] = []
  while (await cursor.hasNext()) {
    const entry = await cursor.next()
    if (!entry) {
      continue
    }
    chunk.push(entry)
    if (chunk.length >= chunkSize) {
      await fold(chunk)
      chunk.length = 0
    }
  }
  await fold(chunk)

  const writes: AnyBulkWriteOperation<PlayerModel>[] = [...best].map(([steamId, perGamemode]) => ({
    updateOne: {
      filter: { steamId },
      update: {
        $set: Object.fromEntries(
          [...perGamemode].map(([gamemode, records]) => [`stats.records.${gamemode}`, records]),
        ),
      } as StrictUpdateFilter<PlayerModel>,
    },
  }))
  const { matchedCount } =
    writes.length > 0 ? await collections.players.bulkWrite(writes) : { matchedCount: 0 }

  logger.info(`backfilled records for ${matchedCount} players`)
}

// logs.tf keys its players by steam3 id; players are stored by steam64 id.
function toSteamId64(playerKey: string): SteamId64 | undefined {
  try {
    return new SteamID(playerKey).toString() as SteamId64
  } catch {
    logger.warn({ playerKey }, 'unexpected player key in a logs.tf log')
    return undefined
  }
}
