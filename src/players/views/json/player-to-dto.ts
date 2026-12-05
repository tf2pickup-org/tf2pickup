import type { PickDeep } from 'type-fest'
import type { PlayerModel } from '../../../database/models/player.model'
import type { playerDtoProjection } from './player-dto-projection'

export function playerToDto(player: PickDeep<PlayerModel, keyof typeof playerDtoProjection>) {
  return {
    steamId: player.steamId,
    name: player.name,
    joinedAt: player.joinedAt.toISOString(),
    avatar: player.avatar,
    roles: player.roles,
    // only the counters the API has always exposed; records and activity are stored for the
    // profile page and would bloat every response
    stats: {
      totalGames: player.stats.totalGames,
      gamesByClass: player.stats.gamesByClass,
    },
    etf2lProfileId: player.etf2lProfile?.id ?? null,
    twitchTvProfileUrl: player.twitchTvProfile
      ? `https://www.twitch.tv/${player.twitchTvProfile.login}`
      : null,
    activeGame: player.activeGame ?? null,
    _links: {
      self: { href: `/api/v1/players/${player.steamId}` },
      games: { href: `/api/v1/players/${player.steamId}/games` },
    },
  }
}
