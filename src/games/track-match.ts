import { isDeepStrictEqual } from 'node:util'
import { ValueType } from '@opentelemetry/api'
import { omit } from 'es-toolkit'
import { collections } from '../database/collections'
import type { GameNumber } from '../database/models/game.model'
import { events } from '../events'
import { logger } from '../logger'
import { meter } from '../otel'
import { logError } from '../utils/log-error'
import { scheduleUploadLogs } from '../logs-tf/schedule-upload-logs'
import { decodeLogLine, type LogLineEvent } from './decode-log-line'
import { gameLogSink } from './game-log-sink'
import { gameLifecycle } from './lifecycle'
import { runningGameStates } from './lifecycle/running-game-states'
import { matchTrackerMutex } from './match-tracker-mutex'
import { matchTransition, type MatchState } from './match-transition'
import { update } from './update'

const eventCounter = meter.createCounter('tf2pickup.games.events.count', {
  description: 'Game events that come from the gameserver',
  unit: '1',
  valueType: ValueType.INT,
})

const roundEvents = new Set<LogLineEvent['type']>([
  'round start',
  'round win',
  'round stalemate',
  'round length',
  'score reported',
  'point captured',
])

/**
 * Applies a game server log line (without the leading "L ") to the match of
 * the game it belongs to. A game's lines are applied one at a time in the
 * order they were logged: everything a line writes to the game, to the match
 * state and to the game's raw log lands before the next line is read. Lines of
 * a server no longer assigned to the game are ignored. Returns the game's
 * number if the line was a match event of a known game.
 */
export async function trackMatch(logSecret: string, line: string): Promise<GameNumber | undefined> {
  return await matchTrackerMutex(logSecret, async () => {
    try {
      const gameNumber = await apply(logSecret, line)
      if (gameNumber === undefined) {
        eventCounter.add(1, { 'tf2pickup.games.event.handled': false })
      }
      return gameNumber
    } finally {
      gameLogSink.push({ password: logSecret, payload: line })
    }
  })
}

async function apply(logSecret: string, line: string): Promise<GameNumber | undefined> {
  const event = decodeLogLine(line)
  if (event === null) {
    return undefined
  }

  const found = await collections.games.findOne({ logSecret }, { projection: { number: 1 } })
  if (found === null) {
    logger.error({ message: line }, `error handling game event: no such game`)
    return undefined
  }

  return await matchTrackerMutex(found.number, async () => {
    const game = await collections.games.findOne(
      { number: found.number, logSecret },
      {
        projection: {
          number: 1,
          state: 1,
          score: 1,
          ...(event.type === 'final score reported' && { events: 1 }),
        },
      },
    )
    if (game === null) {
      return undefined
    }

    eventCounter.add(1, {
      'tf2pickup.games.event.handled': true,
      'tf2pickup.game.number': game.number,
    })

    let upload: Promise<void> | undefined
    switch (event.type) {
      case 'player connected':
        events.emit('match/player:connected', {
          gameNumber: game.number,
          steamId: event.steamId,
          ipAddress: event.ipAddress,
        })
        break
      case 'player said':
        events.emit('match/player:said', {
          gameNumber: game.number,
          steamId: event.steamId,
          message: event.message,
        })
        return game.number
      case 'invalid player':
        return game.number
      case 'game over':
        upload = scheduleUploadLogs(game.number).catch(logError)
        break
    }

    const roundEvent = roundEvents.has(event.type)
    if (roundEvent && !runningGameStates.includes(game.state)) {
      return game.number
    }

    const stored = roundEvent
      ? await collections.gamesRoundProgress.findOne({ gameNumber: game.number })
      : null
    const state: MatchState = stored ? omit(stored, ['_id', 'gameNumber']) : {}
    const next = matchTransition(state, event, game, new Date())

    for (const command of next.commands) {
      switch (command.type) {
        case 'start':
          await gameLifecycle.start(game.number)
          break
        case 'restart':
          if (await gameLifecycle.restart(game.number)) {
            await gameLogSink.clear(logSecret)
          }
          break
        case 'end':
          await gameLifecycle.end(game.number)
          break
        case 'set connection':
          await gameLifecycle.setConnection(
            game.number,
            command.player,
            command.status,
            command.event,
          )
          break
        case 'update':
          await update(game.number, command.update)
          break
      }
    }

    if (!isDeepStrictEqual(next.state, state)) {
      if (Object.keys(next.state).length === 0) {
        await collections.gamesRoundProgress.deleteOne({ gameNumber: game.number })
      } else {
        await collections.gamesRoundProgress.replaceOne(
          { gameNumber: game.number },
          { ...next.state, gameNumber: game.number },
          { upsert: true },
        )
      }
    }

    await upload
    return game.number
  })
}
