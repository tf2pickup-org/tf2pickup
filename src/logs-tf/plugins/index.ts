import fp from 'fastify-plugin'
import { events } from '../../events'
import { minutesToMilliseconds, secondsToMilliseconds } from 'date-fns'
import { logger } from '../../logger'
import { collections } from '../../database/collections'
import { uploadLogs } from '../upload-logs'
import { extractLogId } from '../extract-log-id'
import { fetchLog, LogsTfRateLimitError } from '../fetch-log'
import type { GameNumber } from '../../database/models/game.model'
import { environment } from '../../environment'
import { tasks } from '../../tasks'
import { games } from '../../games'
import { errors } from '../../errors'
import { gameLogSink } from '../../games/game-log-sink'
import { reconcileScoreWithLogsTf } from '../reconcile-score-with-logs-tf'
import { updatePlayerRecords } from '../update-player-records'
import { matchTrackerMutex } from '../../games/match-tracker-mutex'
import { safe } from '../../utils/safe'
import { runningGameStates } from '../../games/lifecycle/running-game-states'

export default fp(
  // eslint-disable-next-line @typescript-eslint/require-await
  async () => {
    events.on(
      'game:updated',
      safe(async ({ before, after }) => {
        if (runningGameStates.includes(before.state) && !runningGameStates.includes(after.state)) {
          await updatePlayerRecords(after.number)
        }
      }),
    )

    if (!environment.LOGS_TF_API_KEY) {
      logger.warn('logs.tf API key is missing, logs.tf integration disabled')
      return
    }

    events.on(
      'game:updated',
      safe(async ({ before, after }) => {
        if (!after.logsUrl || after.logsUrl === before.logsUrl) {
          return
        }

        const logId = extractLogId(after.logsUrl)
        if (!logId) return
        await tasks.schedule('logsTf:fetchLog', secondsToMilliseconds(30), {
          gameNumber: after.number,
          logId,
        })
      }),
    )
  },
  {
    name: 'logs.tf integration',
  },
)

tasks.register('logsTf:fetchLog', async ({ gameNumber, logId }) => {
  try {
    const data = await fetchLog(logId)
    await collections.logsTfLogs.insertOne({ logId, gameNumber, fetchedAt: new Date(), data })
    await reconcileScoreWithLogsTf(gameNumber, data)
    await updatePlayerRecords(gameNumber, data)
  } catch (error) {
    if (error instanceof LogsTfRateLimitError) {
      logger.warn({ gameNumber, logId }, 'logs.tf rate limited, retrying in 5 minutes')
      await tasks.schedule('logsTf:fetchLog', minutesToMilliseconds(5), { gameNumber, logId })
      return
    }
    throw error
  }
})

tasks.register('logsTf:uploadLogs', async ({ gameNumber }) => {
  if (!environment.LOGS_TF_API_KEY) {
    return
  }

  const { logFile, map } = await getGameLogs(gameNumber)

  logger.info({ gameNumber }, 'uploading logs to logs.tf')
  const url = await uploadLogs({
    gameNumber,
    mapName: map,
    logFile: logFile,
  })
  logger.info({ gameNumber, url }, 'logs uploaded to logs.tf')
  // storing the url schedules the parsed-log fetch, which reconciles the score
  await games.update(gameNumber, { $set: { logsUrl: url } })
})

async function getGameLogs(gameNumber: GameNumber): Promise<{ logFile: string; map: string }> {
  const game = await games.findOne({ number: gameNumber }, ['logSecret', 'map'])
  if (!game.logSecret) {
    throw errors.badRequest(`game is missing log secret: #${gameNumber}`)
  }

  // Wait for all pending log messages to be saved before fetching
  await matchTrackerMutex(game.logSecret, () => Promise.resolve())
  await gameLogSink.waitForCompletion(game.logSecret)

  const gameLogs = await collections.gameLogs.findOne({
    logSecret: game.logSecret,
  })
  if (!gameLogs) {
    throw errors.notFound(`game logs not found for game #${gameNumber}`)
  }

  return {
    logFile: gameLogs.logs.map(line => `L ${line}`).join('\n'),
    map: game.map,
  }
}
