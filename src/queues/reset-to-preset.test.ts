import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ObjectId } from 'mongodb'
import type { QueueId, QueueModel } from '../database/models/queue.model'
import { mapPool } from '../maps/pool'
import type { SteamId64 } from '../shared/types/steam-id-64'
import { get } from './get'
import { presetChanges } from './preset-changes'
import { queuePresets } from './presets'
import { resetToPreset } from './reset-to-preset'
import { update } from './update'

vi.mock('./get', () => ({ get: vi.fn() }))
vi.mock('./update', () => ({ update: vi.fn() }))
vi.mock('../maps/pool', () => ({ mapPool: { set: vi.fn() } }))

const id = new ObjectId() as QueueId
const actor = '76561198000000001' as SteamId64
const sixesMaps = queuePresets.find(({ slug }) => slug === 'auto-6v6-restricted')!.maps

function queue(overrides: Partial<QueueModel>) {
  return {
    _id: id,
    slug: 'auto-6v6-restricted',
    gamemode: '6v6',
    launchMode: 'auto',
    name: '🔒 6v6',
    requireVerification: true,
    skillThreshold: 2,
    maps: [...sixesMaps],
    ...overrides,
  } as QueueModel
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('presetChanges()', () => {
  it('is empty for an untouched preset', () => {
    expect(presetChanges(queue({}))).toEqual([])
  })

  it("lists the preset's settings an admin changed", () => {
    expect(presetChanges(queue({ name: 'Restricted', skillThreshold: 1.5 }))).toEqual([
      'name',
      'skillThreshold',
    ])
  })

  it('lists a map pool an admin changed', () => {
    const [first, ...rest] = sixesMaps
    expect(presetChanges(queue({ maps: [{ ...first!, execConfig: 'rgl_6v6' }, ...rest] }))).toEqual(
      ['maps'],
    )
    expect(presetChanges(queue({ maps: [{ name: 'cp_badlands' }, ...rest] }))).toEqual(['maps'])
  })

  it("ignores the maps' play history", () => {
    expect(presetChanges(queue({ maps: sixesMaps.map(map => ({ ...map, cooldown: 1 })) }))).toEqual(
      [],
    )
  })

  it('ignores settings the preset does not set', () => {
    expect(presetChanges(queue({ readyUpTimeout: 1, whitelistId: 'etf2l_6v6' }))).toEqual([])
  })

  it('is empty for a custom queue', () => {
    expect(presetChanges(queue({ slug: 'late-night', skillThreshold: 5 }))).toEqual([])
  })

  it('treats a preset slug with another gamemode as custom', () => {
    expect(presetChanges(queue({ gamemode: '9v9' as never, skillThreshold: 5 }))).toEqual([])
  })
})

describe('resetToPreset()', () => {
  it("rewrites the preset's settings and map pool", async () => {
    vi.mocked(get).mockResolvedValue(
      queue({
        name: 'Restricted',
        requireVerification: false,
        skillThreshold: null,
        maps: [{ name: 'cp_badlands', cooldown: 1 }],
      }),
    )

    await resetToPreset(id, actor)

    expect(mapPool.set).toHaveBeenCalledWith(id, sixesMaps)
    expect(update).toHaveBeenCalledWith(
      id,
      { name: '🔒 6v6', requireVerification: true, skillThreshold: 2 },
      actor,
    )
  })

  it('clears a threshold an admin set on a preset without one', async () => {
    vi.mocked(get).mockResolvedValue(queue({ slug: 'auto-6v6', name: '6v6', skillThreshold: 3 }))

    await resetToPreset(id, actor)

    expect(update).toHaveBeenCalledWith(
      id,
      { name: '6v6', requireVerification: false, skillThreshold: null },
      actor,
    )
  })

  it('leaves an unchanged map pool and its play history alone', async () => {
    vi.mocked(get).mockResolvedValue(
      queue({ name: 'Restricted', maps: sixesMaps.map(map => ({ ...map, cooldown: 1 })) }),
    )

    await resetToPreset(id, actor)

    expect(mapPool.set).not.toHaveBeenCalled()
  })

  it('keeps the play history of the maps the preset still has', async () => {
    const [first, ...rest] = sixesMaps
    vi.mocked(get).mockResolvedValue(
      queue({
        maps: [
          { ...first!, cooldown: 1 },
          { name: 'cp_badlands', cooldown: 2 },
        ],
      }),
    )

    await resetToPreset(id, actor)

    expect(mapPool.set).toHaveBeenCalledWith(id, [{ ...first!, cooldown: 1 }, ...rest])
  })

  it('refuses a custom queue', async () => {
    vi.mocked(get).mockResolvedValue(queue({ slug: 'late-night' }))

    await expect(resetToPreset(id, actor)).rejects.toThrow('not a preset')
    expect(update).not.toHaveBeenCalled()
    expect(mapPool.set).not.toHaveBeenCalled()
  })
})
