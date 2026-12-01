import { isDeepStrictEqual } from 'node:util'
import { addDays } from 'date-fns'
import { omit } from 'es-toolkit'
import { collections } from '../database/collections'
import type { GameNumber } from '../database/models/game.model'
import { events } from '../events'
import { logger } from '../logger'
import { keyedMutex } from '../utils/keyed-mutex'
import { decodeLogLine } from './decode-log-line'
import { gameLifecycle } from './lifecycle'
import { matchTransition, type MatchState } from './match-transition'
import { update } from './update'

const exclusive = keyedMutex()

/**
 * Applies a game server log line (without the leading "L ") to the match of
 * the game it belongs to. A game's lines are applied one at a time in the
 * order they were logged: everything a line writes to the game and to the
 * match state lands before the next line is read. Returns the game's number
 * if the line was a match event of a known game.
 */
export async function trackMatch(logSecret: string, line: string): Promise<GameNumber | undefined> {
  const event = decodeLogLine(line)
  if (event === null) {
    return undefined
  }

  return await exclusive(logSecret, async () => {
    const game = await collections.games.findOne(
      { logSecret },
      { projection: { number: 1, score: 1, events: 1 } },
    )
    if (game === null) {
      logger.error({ message: line }, `error handling game event: no such game`)
      return undefined
    }

    const stored = await collections.gamesRoundProgress.findOne({ gameNumber: game.number })
    const state: MatchState = stored ? omit(stored, ['_id', 'gameNumber', 'expiresAt']) : {}
    const next = matchTransition(state, event, game, new Date())

    for (const command of next.commands) {
      switch (command.type) {
        case 'start':
          await gameLifecycle.start(game.number)
          break
        case 'restart':
          await gameLifecycle.restart(game.number)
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
          { ...next.state, gameNumber: game.number, expiresAt: addDays(new Date(), 1) },
          { upsert: true },
        )
      }
    }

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
        break
    }

    return game.number
  })
}
