import type { PlayerModel } from '../../../database/models/player.model'
import type { playerDtoProjection } from './player-dto-projection'

type ProjectedField = keyof typeof playerDtoProjection
type ProjectedStat = ProjectedField extends infer F
  ? F extends `stats.${infer K}`
    ? K
    : never
  : never

export function playerToDto(
  player: Pick<PlayerModel, Exclude<ProjectedField, `${string}.${string}`>> & {
    stats: Pick<PlayerModel['stats'], ProjectedStat & keyof PlayerModel['stats']>
  },
) {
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
