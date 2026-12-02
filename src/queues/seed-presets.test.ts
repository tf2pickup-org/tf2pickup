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

const seeded = () => vi.mocked(collections.queues.insertMany).mock.calls[0]![0] as QueueModel[]

beforeEach(() => {
  vi.clearAllMocks()
})

describe('seedPresets()', () => {
  it('adds the missing presets, disabled, after the last queue', async () => {
    const [, ...rest] = queuePresets
    withSlugs(...rest.map(({ slug }) => slug).filter(slug => slug !== 'auto-ultitrio'))
    vi.mocked(collections.queues.findOne).mockResolvedValue({ position: 7 } as never)

    await seedPresets()

    expect(seeded()).toEqual([
      expect.objectContaining({
        slug: queuePresets[0]!.slug,
        position: 8,
        enabled: false,
        maps: queuePresets[0]!.maps,
      }),
      expect.objectContaining({ slug: 'auto-ultitrio', position: 9, enabled: false }),
    ])
  })

  it('stores only queue fields', async () => {
    withSlugs()
    vi.mocked(collections.queues.findOne).mockResolvedValue(null)

    await seedPresets()

    expect(seeded()).toHaveLength(queuePresets.length)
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
    withSlugs(...queuePresets.map(({ slug }) => slug))

    await seedPresets()

    expect(collections.queues.insertMany).not.toHaveBeenCalled()
  })
})
