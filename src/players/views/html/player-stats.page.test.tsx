import { describe, expect, it, vi } from 'vitest'
import { parse } from 'node-html-parser'
import { format, subDays, subYears } from 'date-fns'
import { PlayerStatsPage } from './player-stats.page'
import type { PlayerPageData } from './player.page'
import { Gamemode } from '../../../shared/types/gamemode'
import type { SteamId64 } from '../../../shared/types/steam-id-64'

vi.mock('./player-profile-layout', () => ({
  PlayerProfileLayout: (props: { children: JSX.Element }) => <div>{props.children}</div>,
}))

const steamId = '76561198000000001' as SteamId64
const recentDay = format(subDays(new Date(), 3), 'yyyy-MM-dd')
const oldDay = format(subYears(new Date(), 2), 'yyyy-MM-dd')

function player(overrides: Partial<PlayerPageData> = {}): PlayerPageData {
  return {
    steamId,
    name: 'Player',
    joinedAt: new Date('2024-01-01'),
    roles: [],
    'avatar.large': { value: 'https://example.com/a.jpg' },
    stats: {
      totalGames: 12,
      gamesByClass: { [Gamemode.sixes]: { scout: 12 } },
      records: {
        [Gamemode.sixes]: {
          kills: { value: 25, gameNumber: 3 },
          kd: { value: Infinity, gameNumber: 7, kills: 20, deaths: 0 },
        },
      },
      activity: { [recentDay]: 2, [oldDay]: 9 },
    },
    ...overrides,
  } as PlayerPageData
}

function render(overrides: Partial<PlayerPageData> = {}) {
  return parse(`${PlayerStatsPage({ player: player(overrides) })}`)
}

describe('PlayerStatsPage()', () => {
  it('shows the records stored on the player, linking to the game that set them', () => {
    const root = render()

    const tiles = root.querySelectorAll('.player-stats-tile')
    const byLabel = new Map(
      tiles.map(tile => [
        tile.querySelector('.player-stats-tile-label')!.textContent,
        tile.querySelector('.player-stats-tile-value')!.textContent,
      ]),
    )

    expect(byLabel.get('Most kills')).toBe('25')
    expect(byLabel.get('Highest K/D')).toBe('∞ (20/0)')
    expect(tiles.find(tile => tile.textContent?.includes('Most kills'))!.getAttribute('href')).toBe(
      '/games/3',
    )

    // a record the player has none of
    expect(byLabel.get('Most ubers')).toBe('—')
  })

  it('shows the activity stored on the player, within the last year only', () => {
    const recent = parse(`${render()}`).querySelector(
      `[title="2 games on ${format(new Date(recentDay), 'MMM d, yyyy')}"]`,
    )
    expect(recent).not.toBeNull()

    expect(
      render().querySelector(`[title="9 games on ${format(new Date(oldDay), 'MMM d, yyyy')}"]`),
    ).toBeNull()
  })

  it('falls back to an empty heatmap for a player with no stored activity', () => {
    const root = render({ stats: { totalGames: 0, gamesByClass: {} } as PlayerPageData['stats'] })
    expect(root.querySelectorAll('.player-stats-section').length).toBe(1)
  })
})
