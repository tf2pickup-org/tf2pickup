import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { parse } from 'node-html-parser'
import { PlayerStatsPage } from './player-stats.page'
import type { PlayerPageData } from './player.page'
import { Gamemode } from '../../../shared/types/gamemode'
import type { SteamId64 } from '../../../shared/types/steam-id-64'

vi.mock('./player-profile-layout', () => ({
  PlayerProfileLayout: ({ children }: { children: JSX.Element }) => <div>{children}</div>,
}))

const steamId = '76561198000000001' as SteamId64

function cell(title: string) {
  return `[title="${title}"]`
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
      activity: { '2026-12-02': 2, '2024-12-05': 9 },
    },
    ...overrides,
  } as PlayerPageData
}

function render(overrides: Partial<PlayerPageData> = {}) {
  return parse(`${PlayerStatsPage({ player: player(overrides) })}`)
}

describe('PlayerStatsPage()', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] })
    // a local date, since both the stored day keys and the heatmap cells are local calendar days
    vi.setSystemTime(new Date(2026, 11, 5, 12))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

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

    // the nine-game day lies outside of the heatmap's year, so it neither shows nor scales the rest
    expect(root.querySelector(cell('9 games on Dec 5, 2024'))).toBeNull()
    expect(root.querySelector(cell('2 games on Dec 2, 2026'))!.getAttribute('data-activity')).toBe(
      '4',
    )
    expect(root.querySelector(cell('0 games on Dec 3, 2026'))).not.toBeNull()
  })

  it('falls back to an empty heatmap for a player with no stored activity', () => {
    const root = render({ stats: { totalGames: 0, gamesByClass: {} } as PlayerPageData['stats'] })

    const day = root.querySelector(cell('0 games on Dec 2, 2026'))
    expect(day).not.toBeNull()
    expect(day!.getAttribute('data-activity')).toBeUndefined()
  })
})
