import { beforeEach, describe, expect, it, vi } from 'vitest'
import { collections } from '../database/collections'
import type { QueueModel } from '../database/models/queue.model'
import { queuePresets } from './presets'
import { seedPresets } from './seed-presets'

vi.mock('../database/collections', () => ({
  collections: {
    queues: { find: vi.fn(), findOne: vi.fn(), insertMany: vi.fn() },
  },
}))
vi.mock('../logger', () => ({ logger: { info: vi.fn() } }))

function withSlugs(...slugs: string[]) {
  vi.mocked(collections.queues.find).mockReturnValue({
    toArray: vi.fn().mockResolvedValue(slugs.map(slug => ({ slug }))),
  } as never)
}

// the approved catalog, in the admin panel's row order
const presetSlugs = [
  'auto-6v6',
  'auto-6v6-restricted',
  'captain-6v6',
  'auto-9v9',
  'auto-9v9-restricted',
  'captain-9v9',
  'auto-bball',
  'auto-ultiduo',
  'auto-4v4',
  'auto-ultitrio',
]

const seeded = () => vi.mocked(collections.queues.insertMany).mock.calls[0]![0] as QueueModel[]

beforeEach(() => {
  vi.clearAllMocks()
})

describe('seedPresets()', () => {
  it('adds the missing presets, disabled, after the last queue', async () => {
    withSlugs(...presetSlugs.slice(1, -1))
    vi.mocked(collections.queues.findOne).mockResolvedValue({ position: 7 } as never)

    await seedPresets()

    expect(seeded()).toEqual([
      expect.objectContaining({
        slug: 'auto-6v6',
        position: 8,
        enabled: false,
        maps: queuePresets.find(({ slug }) => slug === 'auto-6v6')!.maps,
      }),
      expect.objectContaining({ slug: 'auto-ultitrio', position: 9, enabled: false }),
    ])
  })

  it('stores only queue fields', async () => {
    withSlugs()
    vi.mocked(collections.queues.findOne).mockResolvedValue(null)

    await seedPresets()

    expect(seeded().map(({ slug }) => slug)).toEqual(presetSlugs)
    expect(seeded()[0]).not.toHaveProperty('eyebrow')
    expect(seeded()[0]).not.toHaveProperty('description')
    expect(seeded()[0]).not.toHaveProperty('group')
    expect(seeded()[0]).toMatchObject({ position: 0, readyUpTimeout: 40000 })
  })

  it('copies the restricted presets threshold and verification', async () => {
    withSlugs()
    vi.mocked(collections.queues.findOne).mockResolvedValue(null)

    await seedPresets()

    expect(seeded().find(({ slug }) => slug === 'auto-6v6-restricted')).toMatchObject({
      skillThreshold: 2,
      requireVerification: true,
    })
  })

  it('leaves the queues alone when every preset exists', async () => {
    withSlugs(...presetSlugs)

    await seedPresets()

    expect(collections.queues.insertMany).not.toHaveBeenCalled()
  })
})
