import { describe, it, expect, vi, beforeEach } from 'vitest'

const { environment } = vi.hoisted(() => ({
  environment: { LOGS_TF_API_KEY: 'key' as string | undefined },
}))

vi.mock('../environment', () => ({ environment }))
vi.mock('../configuration', () => ({ configuration: { get: vi.fn() } }))
vi.mock('../tasks', () => ({ tasks: { schedule: vi.fn() } }))
vi.mock('../logger', () => ({ logger: { debug: vi.fn() } }))

import { configuration } from '../configuration'
import { tasks } from '../tasks'
import { LogsTfUploadMethod } from '../shared/types/logs-tf-upload-method'
import type { GameNumber } from '../database/models/game.model'
import { scheduleUploadLogs } from './schedule-upload-logs'

const gameNumber = 7615 as GameNumber

describe('scheduleUploadLogs()', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    environment.LOGS_TF_API_KEY = 'key'
    vi.mocked(configuration.get).mockResolvedValue(LogsTfUploadMethod.backend as never)
  })

  it('schedules the upload when the backend uploads logs', async () => {
    await scheduleUploadLogs(gameNumber)
    expect(tasks.schedule).toHaveBeenCalledWith('logsTf:uploadLogs', 5000, { gameNumber })
  })

  it.each(Object.values(LogsTfUploadMethod).filter(m => m !== LogsTfUploadMethod.backend))(
    'does not schedule the upload when the upload method is %s',
    async method => {
      vi.mocked(configuration.get).mockResolvedValue(method as never)
      await scheduleUploadLogs(gameNumber)
      expect(tasks.schedule).not.toHaveBeenCalled()
    },
  )

  it('does not schedule the upload without a logs.tf API key', async () => {
    environment.LOGS_TF_API_KEY = undefined
    await scheduleUploadLogs(gameNumber)
    expect(tasks.schedule).not.toHaveBeenCalled()
  })
})
