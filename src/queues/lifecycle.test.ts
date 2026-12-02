import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ObjectId } from 'mongodb'
import { collections } from '../database/collections'
import type { QueueId } from '../database/models/queue.model'
import type { SteamId64 } from '../shared/types/steam-id-64'
import { create } from './create'
import { disable } from './disable'
import { enable } from './enable'
import { get } from './get'
import { list } from './list'
import { reorder } from './reorder'
import { remove } from './remove'
import { engines } from './engines'
import { events } from '../events'
import { QueueState } from '../database/models/queue-state.model'
import { playersToRemove } from './players-to-remove'

vi.mock('../database/collections', () => {
  const collection = () => ({
    countDocuments: vi.fn(),
    deleteMany: vi.fn(),
    deleteOne: vi.fn(),
    find: vi.fn(() => ({ toArray: vi.fn().mockResolvedValue([]) })),
    findOne: vi.fn(),
    insertOne: vi.fn(),
    updateOne: vi.fn(),
    bulkWrite: vi.fn(),
  })
  return {
    collections: {
      queues: collection(),
      queueSlots: collection(),
      queueState: collection(),
      queueMapOptions: collection(),
      queueMapVotes: collection(),
      queueFriends: collection(),
    },
  }
})
vi.mock('../activity-log', () => ({ activityLog: { record: vi.fn() } }))
vi.mock('../events', () => ({ events: { emit: vi.fn() } }))
vi.mock('./get', () => ({ get: vi.fn() }))
vi.mock('./list', () => ({ list: vi.fn() }))
vi.mock('./queue-command', () => ({
  queueCommand: vi.fn((_operation: string, fn: (emit: () => void) => Promise<unknown>) =>
    fn(vi.fn()),
  ),
}))
vi.mock('./players-to-remove', () => ({ playersToRemove: vi.fn() }))
vi.mock('./engines', () => ({
  engines: {
    auto: { reset: vi.fn(), teardown: vi.fn() },
    captain: { reset: vi.fn(), teardown: vi.fn() },
  },
}))

const id = new ObjectId() as QueueId
const actor = '76561198000000001' as SteamId64
const maps = [{ name: 'a' }, { name: 'b' }, { name: 'c' }]

function withQueue(queue: object) {
  vi.mocked(get).mockResolvedValue({
    _id: id,
    slug: 'q',
    position: 3,
    maps,
    launchMode: 'auto',
    ...queue,
  } as never)
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(playersToRemove).mockReset().mockResolvedValue(0)
})

describe('create()', () => {
  it('adds a disabled queue after the last one', async () => {
    vi.mocked(collections.queues.countDocuments).mockResolvedValue(0)
    vi.mocked(collections.queues.findOne).mockResolvedValue({ position: 5 } as never)

    const queue = await create(
      { slug: 'new-queue', name: 'New', gamemode: '6v6' as never, launchMode: 'auto' },
      maps,
      actor,
    )

    expect(queue).toMatchObject({ slug: 'new-queue', position: 6, enabled: false, maps })
    expect(collections.queues.insertOne).toHaveBeenCalledWith(queue)
  })

  it('creates a captain queue without a skill threshold', async () => {
    vi.mocked(collections.queues.countDocuments).mockResolvedValue(0)
    vi.mocked(collections.queues.findOne).mockResolvedValue(null)

    const queue = await create(
      {
        slug: 'captains',
        name: 'Captains',
        gamemode: '6v6' as never,
        launchMode: 'captain',
        skillThreshold: 2,
      },
      maps,
      actor,
    )

    expect(queue).toMatchObject({ launchMode: 'captain', skillThreshold: null, pickTimeout: 10000 })
  })

  it('refuses a captain queue for a gamemode without captain roles', async () => {
    await expect(
      create(
        { slug: 'duo', name: 'x', gamemode: 'ultiduo' as never, launchMode: 'captain' },
        [],
        actor,
      ),
    ).rejects.toThrow('cannot use captain mode')
    expect(collections.queues.insertOne).not.toHaveBeenCalled()
  })

  it('rejects a slug that is taken', async () => {
    vi.mocked(collections.queues.countDocuments).mockResolvedValue(1)
    await expect(
      create({ slug: 'taken', name: 'x', gamemode: '6v6' as never, launchMode: 'auto' }, [], actor),
    ).rejects.toThrow('queue taken already exists')
  })

  it.each(['auto-6v6', 'auto-4v4'])('reserves the %s slug', async slug => {
    vi.mocked(collections.queues.countDocuments).mockResolvedValue(0)
    await expect(
      create({ slug, name: 'x', gamemode: '6v6' as never, launchMode: 'auto' }, [], actor),
    ).rejects.toThrow(`the ${slug} slug is reserved`)
    expect(collections.queues.insertOne).not.toHaveBeenCalled()
  })

  it('rejects an invalid slug', async () => {
    await expect(
      create(
        { slug: 'Bad Slug', name: 'x', gamemode: '6v6' as never, launchMode: 'auto' },
        [],
        actor,
      ),
    ).rejects.toThrow()
    expect(collections.queues.insertOne).not.toHaveBeenCalled()
  })
})

describe('enable()', () => {
  it('enables the queue and sets up its slots', async () => {
    withQueue({ enabled: false })
    await enable(id, actor)
    expect(collections.queues.updateOne).toHaveBeenCalledWith(
      { _id: id },
      { $set: { enabled: true } },
    )
    expect(engines.auto.reset).toHaveBeenCalledWith(id)
  })

  it('sets up a captain queue through the captain engine only', async () => {
    withQueue({ enabled: false, launchMode: 'captain' })
    await enable(id, actor)
    expect(engines.captain.reset).toHaveBeenCalledWith(id)
    expect(engines.auto.reset).not.toHaveBeenCalled()
  })

  it('refuses a queue with fewer than 3 maps', async () => {
    withQueue({ enabled: false, maps: [{ name: 'a' }] })
    await expect(enable(id, actor)).rejects.toThrow('at least 3 maps')
    expect(engines.auto.reset).not.toHaveBeenCalled()
  })
})

describe('disable()', () => {
  it('refuses to disable the last enabled queue', async () => {
    withQueue({ enabled: true })
    vi.mocked(collections.queues.countDocuments).mockResolvedValue(1)
    await expect(disable(id, actor)).rejects.toThrow('at least one queue must stay enabled')
    expect(collections.queues.updateOne).not.toHaveBeenCalled()
  })

  it("tears the queue down through its launch mode's engine", async () => {
    withQueue({ enabled: true, launchMode: 'captain' })
    vi.mocked(collections.queues.countDocuments).mockResolvedValue(2)

    await disable(id, actor)

    expect(collections.queues.updateOne).toHaveBeenCalledWith(
      { _id: id },
      { $set: { enabled: false } },
    )
    expect(engines.captain.teardown).toHaveBeenCalledWith(id, expect.any(Function))
    expect(engines.auto.teardown).not.toHaveBeenCalled()
  })

  it('keeps a queue with players enabled until the removal is confirmed', async () => {
    withQueue({ enabled: true })
    vi.mocked(collections.queues.countDocuments).mockResolvedValue(2)
    vi.mocked(playersToRemove).mockResolvedValueOnce(1)

    await expect(disable(id, actor)).resolves.toBe(false)

    expect(collections.queues.updateOne).not.toHaveBeenCalled()
    expect(engines.auto.teardown).not.toHaveBeenCalled()
  })

  it('removes the players once confirmed', async () => {
    withQueue({ enabled: true })
    vi.mocked(collections.queues.countDocuments).mockResolvedValue(2)
    vi.mocked(playersToRemove).mockResolvedValueOnce(1)

    await expect(disable(id, actor, { confirmedPlayers: 1 })).resolves.toBe(true)

    expect(collections.queues.updateOne).toHaveBeenCalledWith(
      { _id: id },
      { $set: { enabled: false } },
    )
    expect(engines.auto.teardown).toHaveBeenCalledWith(id, expect.any(Function))
  })

  it('asks again when more players joined than were confirmed', async () => {
    withQueue({ enabled: true })
    vi.mocked(collections.queues.countDocuments).mockResolvedValue(2)
    vi.mocked(playersToRemove).mockResolvedValueOnce(2)

    await expect(disable(id, actor, { confirmedPlayers: 1 })).resolves.toBe(false)

    expect(collections.queues.updateOne).not.toHaveBeenCalled()
    expect(engines.auto.teardown).not.toHaveBeenCalled()
  })

  it('refuses a queue that is launching a game', async () => {
    withQueue({ enabled: true })
    vi.mocked(collections.queues.countDocuments).mockResolvedValue(2)
    vi.mocked(collections.queueState.findOne).mockResolvedValueOnce({
      state: QueueState.launching,
    } as never)
    await expect(disable(id, actor)).rejects.toThrow('the queue is launching a game')
    expect(collections.queues.updateOne).not.toHaveBeenCalled()
  })

  it('keeps the queue enabled when the teardown fails', async () => {
    withQueue({ enabled: true, launchMode: 'auto' })
    vi.mocked(collections.queues.countDocuments).mockResolvedValue(2)
    vi.mocked(engines.auto.teardown).mockRejectedValueOnce(new Error('invalid queue state'))
    await expect(disable(id, actor)).rejects.toThrow('invalid queue state')
    expect(collections.queues.updateOne).not.toHaveBeenCalled()
  })
})

describe('remove()', () => {
  it('refuses an enabled queue', async () => {
    withQueue({ enabled: true })
    await expect(remove(id, actor)).rejects.toThrow('disable the queue before deleting it')
    expect(collections.queues.deleteOne).not.toHaveBeenCalled()
  })

  it('refuses a preset queue', async () => {
    withQueue({ enabled: false, slug: 'auto-ultiduo', gamemode: 'ultiduo' })
    await expect(remove(id, actor)).rejects.toThrow('a preset queue cannot be deleted')
    expect(collections.queues.deleteOne).not.toHaveBeenCalled()
  })

  it('deletes a disabled queue', async () => {
    withQueue({ enabled: false })
    await remove(id, actor)
    expect(collections.queues.deleteOne).toHaveBeenCalledWith({ _id: id })
  })
})

describe('reorder()', () => {
  const queues = [
    { _id: new ObjectId(), slug: 'a' },
    { _id: new ObjectId(), slug: 'b' },
    { _id: new ObjectId(), slug: 'c' },
  ]

  it('stores the new positions and announces the queues that moved', async () => {
    vi.mocked(list).mockResolvedValue(queues as never)

    await reorder(['b', 'a', 'c'])

    expect(collections.queues.bulkWrite).toHaveBeenCalledWith([
      { updateOne: { filter: { slug: 'b' }, update: { $set: { position: 0 } } } },
      { updateOne: { filter: { slug: 'a' }, update: { $set: { position: 1 } } } },
      { updateOne: { filter: { slug: 'c' }, update: { $set: { position: 2 } } } },
    ])
    expect(events.emit).toHaveBeenCalledTimes(2)
  })

  it.each([[['a', 'b']], [['a', 'b', 'b']], [['a', 'b', 'x']]])(
    'refuses an order that is not every queue once: %j',
    async slugs => {
      vi.mocked(list).mockResolvedValue(queues as never)
      await expect(reorder(slugs)).rejects.toThrow('the new order must list every queue once')
      expect(collections.queues.bulkWrite).not.toHaveBeenCalled()
    },
  )
})
