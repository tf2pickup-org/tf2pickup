import { subMonths } from 'date-fns'
import { collections } from '../database/collections'
import { GameState } from '../database/models/game.model'

export async function up() {
  // Clear the launch counts from 037, including players with no completed games.
  await collections.players.updateMany(
    { 'stats.activity': { $exists: true } },
    { $unset: { 'stats.activity': '' } },
  )

  // Keep the same history window as 037, counting the final slots just like recordGameOutcome.
  await collections.games
    .aggregate([
      { $match: { state: GameState.ended, 'events.0.at': { $gte: subMonths(new Date(), 26) } } },
      {
        $project: {
          player: '$slots.player',
          day: {
            $dateToString: {
              format: '%Y-%m-%d',
              date: { $arrayElemAt: ['$events.at', 0] },
              timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            },
          },
        },
      },
      { $unwind: '$player' },
      { $group: { _id: { player: '$player', day: '$day' }, count: { $sum: 1 } } },
      { $group: { _id: '$_id.player', days: { $push: { k: '$_id.day', v: '$count' } } } },
      { $project: { _id: 0, steamId: '$_id', activity: { $arrayToObject: '$days' } } },
      {
        $merge: {
          into: collections.players.collectionName,
          on: 'steamId',
          whenMatched: [{ $set: { 'stats.activity': '$$new.activity' } }],
          whenNotMatched: 'discard',
        },
      },
    ])
    .toArray()
}
