import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('fastify-plugin', () => ({ default: <T>(fn: T): T => fn }))
vi.mock('../../events', () => ({ events: { on: vi.fn() } }))
vi.mock('../../otel', () => ({ meter: { createCounter: () => ({ add: vi.fn() }) } }))
vi.mock('../../database/collections', () => ({
  collections: { gamesRoundProgress: { deleteOne: vi.fn() } },
}))
vi.mock('../track-match', () => ({ trackMatch: vi.fn() }))
vi.mock('../../utils/log-error', () => ({ logError: vi.fn() }))

import { events } from '../../events'
import { collections } from '../../database/collections'
import { logError } from '../../utils/log-error'
import plugin from './track-matches'

describe('track matches', () => {
  let gameEnded: (params: { game: { number: number } }) => void

  beforeEach(async () => {
    vi.clearAllMocks()
    await (plugin as unknown as () => Promise<void>)()
    gameEnded = vi
      .mocked(events.on)
      .mock.calls.find(([name]) => name === 'game:ended')![1] as typeof gameEnded
  })

  it('removes the match state of a game that ended, however it ended', async () => {
    gameEnded({ game: { number: 7615 } })
    await vi.waitFor(() => {
      expect(collections.gamesRoundProgress.deleteOne).toHaveBeenCalledWith({ gameNumber: 7615 })
    })
  })

  it('does not let a failed removal escape the listener', async () => {
    vi.mocked(collections.gamesRoundProgress.deleteOne).mockRejectedValueOnce(new Error('db down'))
    expect(() => gameEnded({ game: { number: 7615 } })).not.toThrow()
    await vi.waitFor(() => {
      expect(logError).toHaveBeenCalledWith(new Error('db down'))
    })
  })
})
