import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ObjectId } from 'mongodb'
import type { QueueId, QueueModel } from '../database/models/queue.model'
import type { SteamId64 } from '../shared/types/steam-id-64'
import { get } from './get'
import { presetChanges } from './preset-changes'
import { resetToPreset } from './reset-to-preset'
import { update } from './update'

vi.mock('./get', () => ({ get: vi.fn() }))
vi.mock('./update', () => ({ update: vi.fn() }))

const id = new ObjectId() as QueueId
const actor = '76561198000000001' as SteamId64

function queue(overrides: Partial<QueueModel>) {
  return {
    _id: id,
    slug: 'auto-6v6-restricted',
    gamemode: '6v6',
    launchMode: 'auto',
    name: '🔒 6v6',
    requireVerification: true,
    skillThreshold: 2,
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
  it("rewrites the preset's settings", async () => {
    vi.mocked(get).mockResolvedValue(
      queue({ name: 'Restricted', requireVerification: false, skillThreshold: null }),
    )

    await resetToPreset(id, actor)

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

  it('refuses a custom queue', async () => {
    vi.mocked(get).mockResolvedValue(queue({ slug: 'late-night' }))

    await expect(resetToPreset(id, actor)).rejects.toThrow('not a preset')
    expect(update).not.toHaveBeenCalled()
  })
})
