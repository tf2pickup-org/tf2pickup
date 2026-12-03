import { secondsToMilliseconds } from 'date-fns'
import { ObjectId } from 'mongodb'
import { describe, expect, it } from 'vitest'
import type { QueueId, QueueModel } from '../database/models/queue.model'
import { Gamemode } from '../shared/types/gamemode'
import { queueSettingDefault } from './queue-setting-default'

const queue = (slug: string): QueueModel => ({
  _id: new ObjectId() as QueueId,
  slug,
  name: 'renamed',
  gamemode: Gamemode.sixes,
  launchMode: 'auto',
  position: 0,
  enabled: false,
  maps: [],
  skillThreshold: null,
  requireVerification: false,
  readyUpTimeout: 1,
  readyStateTimeout: 1,
  mapCooldown: 0,
  pickTimeout: 1,
  whitelistId: null,
})

describe('queueSettingDefault()', () => {
  it("gives a restricted preset its preset's restriction", () => {
    expect(queueSettingDefault(queue('auto-6v6-restricted'), 'requireVerification')).toBe(true)
    expect(queueSettingDefault(queue('auto-6v6-restricted'), 'skillThreshold')).toBe(2)
    expect(queueSettingDefault(queue('auto-6v6-restricted'), 'name')).toBe('🔒 6v6')
  })

  it('gives a preset the plain default of a setting the preset leaves alone', () => {
    expect(queueSettingDefault(queue('auto-6v6-restricted'), 'readyUpTimeout')).toBe(
      secondsToMilliseconds(40),
    )
  })

  it('gives a custom queue the plain defaults', () => {
    expect(queueSettingDefault(queue('my-6v6'), 'requireVerification')).toBe(false)
    expect(queueSettingDefault(queue('my-6v6'), 'skillThreshold')).toBe(null)
    expect(queueSettingDefault(queue('my-6v6'), 'name')).toBeUndefined()
  })
})
