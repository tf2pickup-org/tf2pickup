import { secondsToMilliseconds } from 'date-fns'
import { configuration } from '../configuration'
import type { GameNumber } from '../database/models/game.model'
import { environment } from '../environment'
import { logger } from '../logger'
import { LogsTfUploadMethod } from '../shared/types/logs-tf-upload-method'
import { tasks } from '../tasks'

export async function scheduleUploadLogs(gameNumber: GameNumber) {
  if (!environment.LOGS_TF_API_KEY) {
    return
  }

  if ((await configuration.get('games.logs_tf_upload_method')) !== LogsTfUploadMethod.backend) {
    logger.debug(`logs.tf upload method is not backend, skipping`)
    return
  }

  await tasks.schedule('logsTf:uploadLogs', secondsToMilliseconds(5), { gameNumber })
}
