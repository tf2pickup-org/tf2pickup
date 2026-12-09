import type { Paths } from 'type-fest'
import type { PlayerModel } from '../../../database/models/player.model'

// the player fields playerToDto reads, so API queries skip the stored records and activity;
// playerToDto takes its input type from these keys, so dropping one it needs stops compiling
export const playerDtoProjection = {
  steamId: 1,
  name: 1,
  joinedAt: 1,
  avatar: 1,
  roles: 1,
  'stats.totalGames': 1,
  'stats.gamesByClass': 1,
  'etf2lProfile.id': 1,
  'twitchTvProfile.login': 1,
  activeGame: 1,
} as const satisfies Partial<Record<Paths<PlayerModel>, 1>>
