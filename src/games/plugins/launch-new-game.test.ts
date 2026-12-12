import { beforeEach, describe, expect, it, vi } from 'vitest'

const listeners = vi.hoisted(() => new Map<string, (snapshot: unknown) => Promise<void>>())

vi.mock('../../events', () => ({
  events: {
    on: vi.fn((name: string, fn: (snapshot: unknown) => Promise<void>) => listeners.set(name, fn)),
  },
}))
vi.mock('../../logger', () => ({ logger: { error: vi.fn(), info: vi.fn() } }))
vi.mock('../launch-game', () => ({ launchGame: vi.fn() }))
vi.mock('../../queues/auto', () => ({ autoEngine: { launchFailed: vi.fn() } }))
vi.mock('../assign-game-server', () => ({ assignGameServer: vi.fn() }))
vi.mock('../rcon/configure', () => ({ configure: vi.fn() }))
vi.mock('../get-orphaned-games', () => ({ getOrphanedGames: vi.fn() }))
const find = vi.hoisted(() => vi.fn())
vi.mock('../../database/collections', () => ({ collections: { games: { find } } }))

import { GameServerProvider, GameState } from '../../database/models/game.model'
import { assignGameServer } from '../assign-game-server'
import { getOrphanedGames } from '../get-orphaned-games'
import { configure } from '../rcon/configure'
import { autoEngine } from '../../queues/auto'
import { launchGame } from '../launch-game'
import plugin from './launch-new-game'

let onListen: () => Promise<void>

beforeEach(async () => {
  vi.clearAllMocks()
  await (plugin as unknown as (app: unknown) => Promise<void>)({
    addHook(name: string, hook: typeof onListen) {
      if (name === 'onListen') onListen = hook
    },
  })
})

describe('queue:launching', () => {
  it('launches an auto queue', async () => {
    await listeners.get('queue:launching')!({ queue: { launchMode: 'auto' } })
    expect(launchGame).toHaveBeenCalled()
  })

  it('ignores a captain queue', async () => {
    await listeners.get('queue:launching')!({ queue: { launchMode: 'captain' } })
    expect(launchGame).not.toHaveBeenCalled()
    expect(autoEngine.launchFailed).not.toHaveBeenCalled()
  })
})

describe('onListen', () => {
  it('resumes assigned games across providers before assigning orphaned games', async () => {
    const games = [
      {
        number: 70,
        state: GameState.configuring,
        gameServer: { provider: GameServerProvider.static },
      },
      {
        number: 71,
        state: GameState.created,
        gameServer: { provider: GameServerProvider.tf2QuickServer, pendingTaskId: 'task' },
      },
      { number: 72, state: GameState.started, gameServer: { provider: GameServerProvider.static } },
    ]
    find.mockImplementation(({ state }: { state: { $in: GameState[] } }) => ({
      toArray: () => Promise.resolve(games.filter(game => state.$in.includes(game.state))),
    }))
    vi.mocked(getOrphanedGames).mockResolvedValue([{ number: 73 } as never])

    await onListen()

    expect(find).toHaveBeenCalledWith(
      { state: { $in: [GameState.created, GameState.configuring] }, gameServer: { $exists: true } },
      { projection: { number: 1 } },
    )
    expect(find).toHaveBeenCalledBefore(vi.mocked(assignGameServer))
    expect(assignGameServer).toHaveBeenCalledWith(73, { retries: 3 })
    expect(configure).toHaveBeenCalledWith(70)
    expect(configure).toHaveBeenCalledWith(71)
    expect(configure).not.toHaveBeenCalledWith(72)
    expect(configure).toHaveBeenCalledWith(73)
    expect(configure).toHaveBeenCalledTimes(3)
  })
})
