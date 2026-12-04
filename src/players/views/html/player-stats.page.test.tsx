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
// local dates, since both the stored day keys and the heatmap cells are local calendar days
const recentDate = subDays(new Date(), 3)
const oldDate = subYears(new Date(), 2)
const recentDay = format(recentDate, 'yyyy-MM-dd')
const oldDay = format(oldDate, 'yyyy-MM-dd')

function cellTitle(day: Date, games: number) {
  return `[title="${games} ${games === 1 ? 'game' : 'games'} on ${format(day, 'MMM d, yyyy')}"]`
}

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
    const root = render()

    expect(root.querySelector(cellTitle(recentDate, 2))).not.toBeNull()
    // the heatmap covers a year, and that day sits outside of it
    expect(root.querySelector(cellTitle(oldDate, 9))).toBeNull()
  })

  it('falls back to an empty heatmap for a player with no stored activity', () => {
    const root = render({ stats: { totalGames: 0, gamesByClass: {} } as PlayerPageData['stats'] })

    // the heatmap is still rendered, just with nothing counted on any day
    expect(root.querySelector(cellTitle(recentDate, 0))).not.toBeNull()
  })
})
