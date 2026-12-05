import { describe, expect, it } from 'vitest'
import { playerToDto } from './player-to-dto'
import { playerDtoProjection } from './player-dto-projection'
import { Gamemode } from '../../../shared/types/gamemode'
import type { PlayerModel } from '../../../database/models/player.model'
import type { SteamId64 } from '../../../shared/types/steam-id-64'
import type { GameNumber } from '../../../database/models/game.model'

const basePlayer: PlayerModel = {
  steamId: '76561198012345678' as SteamId64,
  name: 'TestPlayer',
  joinedAt: new Date('2024-01-01T00:00:00.000Z'),
  avatar: { small: 'small.jpg', medium: 'medium.jpg', large: 'large.jpg' },
  roles: [],
  hasAcceptedRules: true,
  cooldownLevel: 0,
  preferences: {},
  stats: {
    totalGames: 42,
    gamesByClass: { [Gamemode.sixes]: { soldier: 30, scout: 12 } },
  },
}

describe('playerToDto()', () => {
  it('maps basic fields', () => {
    const result = playerToDto(basePlayer)
    expect(result.steamId).toBe('76561198012345678')
    expect(result.name).toBe('TestPlayer')
    expect(result.joinedAt).toBe('2024-01-01T00:00:00.000Z')
    expect(result.avatar).toEqual(basePlayer.avatar)
    expect(result.roles).toEqual([])
    expect(result.stats).toEqual({
      totalGames: 42,
      gamesByClass: { [Gamemode.sixes]: { soldier: 30, scout: 12 } },
    })
  })

  it('returns null for etf2lProfileId when not set', () => {
    const result = playerToDto(basePlayer)
    expect(result.etf2lProfileId).toBeNull()
  })

  it('includes etf2lProfileId when set', () => {
    const player = { ...basePlayer, etf2lProfile: { id: 1, name: 'p', country: 'PL' } }
    expect(playerToDto(player).etf2lProfileId).toBe(1)
  })

  it('returns null for twitchTvProfileUrl when not set', () => {
    expect(playerToDto(basePlayer).twitchTvProfileUrl).toBeNull()
  })

  it('includes twitchTvProfileUrl when set', () => {
    const player = {
      ...basePlayer,
      twitchTvProfile: {
        userId: '123',
        login: 'somestreamer',
        displayName: 'SomeStreamer',
        profileImageUrl: 'https://example.com/img.png',
      },
    }
    expect(playerToDto(player).twitchTvProfileUrl).toBe('https://www.twitch.tv/somestreamer')
  })

  it('returns null for activeGame when not set', () => {
    expect(playerToDto(basePlayer).activeGame).toBeNull()
  })

  it('includes activeGame when set', () => {
    const player = { ...basePlayer, activeGame: 42 as GameNumber }
    expect(playerToDto(player).activeGame).toBe(42)
  })

  it('includes self and games links', () => {
    const result = playerToDto(basePlayer)
    expect(result._links.self.href).toBe('/api/v1/players/76561198012345678')
    expect(result._links.games.href).toBe('/api/v1/players/76561198012345678/games')
  })

  it('omits sensitive fields (bans, skill, preferences, etc.)', () => {
    const player = {
      ...basePlayer,
      bans: [
        {
          actor: '76561198000000001' as SteamId64,
          start: new Date(),
          end: new Date(),
          reason: 'x',
        },
      ],
      skill: { [Gamemode.sixes]: { soldier: 4 } },
    }
    const result = playerToDto(player) as Record<string, unknown>
    expect(result).not.toHaveProperty('bans')
    expect(result).not.toHaveProperty('skill')
    expect(result).not.toHaveProperty('preferences')
    expect(result).not.toHaveProperty('hasAcceptedRules')
    expect(result).not.toHaveProperty('cooldownLevel')
  })

  it('reads only the fields the API queries project', () => {
    const player: PlayerModel = {
      ...basePlayer,
      etf2lProfile: { id: 1, name: 'p', country: 'PL' },
      twitchTvProfile: {
        userId: '123',
        login: 'somestreamer',
        displayName: 'SomeStreamer',
        profileImageUrl: 'https://example.com/img.png',
      },
      activeGame: 42 as GameNumber,
      stats: {
        ...basePlayer.stats,
        records: { [Gamemode.sixes]: { kills: { value: 25, gameNumber: 3 as GameNumber } } },
        activity: { '2026-12-02': 2 },
      },
    }

    // what MongoDB returns for an inclusion projection: only the listed (dotted) paths
    const projected: Record<string, unknown> = {}
    for (const path of Object.keys(playerDtoProjection)) {
      const keys = path.split('.')
      let source: unknown = player
      for (const key of keys) {
        source = (source as Record<string, unknown> | undefined)?.[key]
      }
      if (source === undefined) {
        continue
      }
      let target = projected
      for (const key of keys.slice(0, -1)) {
        target = (target[key] ??= {}) as Record<string, unknown>
      }
      target[keys.at(-1)!] = source
    }

    expect(projected).not.toHaveProperty('stats.activity')
    expect(projected).not.toHaveProperty('stats.records')
    expect(playerToDto(projected as unknown as PlayerModel)).toEqual(playerToDto(player))
  })
})
