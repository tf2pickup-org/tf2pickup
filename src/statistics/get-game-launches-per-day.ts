import { collections } from '../database/collections'

export interface GameLaunchesPerDay {
  day: string
  count: number
}

const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone

// Instance-wide game launches per day, for the global activity heatmap. A single player's
// activity is stored on their own document (see stats.activity) and needs no aggregation.
export async function getGameLaunchesPerDay(since?: Date): Promise<GameLaunchesPerDay[]> {
  return await collections.games
    .aggregate<GameLaunchesPerDay>([
      {
        $match: {
          ...(since !== undefined && { 'events.0.at': { $gte: since } }),
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: '%Y-%m-%d',
              date: {
                $arrayElemAt: ['$events.at', 0],
              },
              timezone,
            },
          },
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          day: '$_id',
          count: 1,
          _id: 0,
        },
      },
    ])
    .toArray()
}
