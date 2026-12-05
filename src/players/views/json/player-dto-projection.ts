// the player fields playerToDto reads, so API queries skip the stored records and activity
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
} as const
